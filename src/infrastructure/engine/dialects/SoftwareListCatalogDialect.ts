import { canonicalAssetKind } from '@/domain/models/AssetKind'
import type { SupportedWarpEngineVersion } from '@/domain/models/WarpEngineVersion'
import {
  asRecord, readOptionalString, readRecord, readString, type JsonRecord
} from '@/infrastructure/json/JsonRecord'
import type { CatalogAccess } from '@/domain/models/CatalogAccess'
import { NO_TAGS, type TagAssignment } from '@/domain/models/CatalogTag'
import type { ForkParent } from '@/domain/models/ForkParent'
import type {
  CatalogAsset, CatalogDialect, CatalogEntry, CatalogRelease, CatalogSoftware
} from '@/infrastructure/engine/dialects/CatalogDialect'

/**
 * The catalog as every WarpEngine from 0.2 to 0.4 serves it.
 *
 * `{ softwares: [ { software: {…}, latestRelease: {…}, releases: [ { assets: [] } ] } ] }`,
 * camelCase throughout. The three versions differ in what they *contain* — 0.3 added
 * the `linux_arm64` asset kinds, so an older engine simply has fewer kinds to offer,
 * and that needs no code: an absent kind is a title reported as unavailable on this
 * machine, which is already the honest answer.
 *
 * The version is carried rather than assumed, so a log line can name which dialect read
 * a catalog even while one class serves several.
 */
export class SoftwareListCatalogDialect implements CatalogDialect {
  public constructor (public readonly version: SupportedWarpEngineVersion) {}

  public listEntries (catalog: unknown): readonly CatalogEntry[] {
    const record = asRecord(catalog)
    if (record === null) return []
    const entries = record['softwares']
    if (!Array.isArray(entries)) return []

    const found: CatalogEntry[] = []
    for (const item of entries) {
      const entry = asRecord(item)
      if (entry === null) continue
      const software = this.readSoftware(entry)
      if (software === null) continue
      found.push({
        software,
        access: this.readAccess(entry),
        latestRelease: this.readLatestRelease(entry),
        releaseCandidates: this.readCandidates(entry)
      })
    }
    return found
  }

  /**
   * What the catalog says about getting this title. Nothing, at these versions.
   *
   * An engine older than 0.5 has no opinion to report, and inventing one here would be
   * worse than admitting it: "not gated" and "could not say" are different answers, and
   * only the first is safe to act on. The subclass that can read it overrides this.
   */
  protected readAccess (entry: JsonRecord): CatalogAccess | null {
    void entry
    return null
  }

  /** A title with no name is not a title: nothing could be keyed by it. */
  protected readSoftware (entry: JsonRecord): CatalogSoftware | null {
    const software = readRecord(entry, 'software')
    if (software === null) return null
    const name = readOptionalString(software, 'name')
    if (name === null) return null
    return {
      name,
      title: readOptionalString(software, 'title') ?? name,
      platform: readString(software, 'platform'),
      status: readString(software, 'status'),
      description: readString(software, 'desc').trim(),
      author: readString(software, 'author').trim(),
      category: readCategory(software),
      imageUrl: readOptionalString(software, 'imageUrl'),
      forkOf: readForkParent(software),
      tags: readTags(software)
    }
  }

  protected readLatestRelease (entry: JsonRecord): CatalogRelease | null {
    const latest = readRecord(entry, 'latestRelease')
    return latest === null ? null : this.readRelease(latest)
  }

  /**
   * The releases to try, newest first and without repeats.
   *
   * `releases` arrives newest-first from the API and `latestRelease` is usually its
   * first element, so identity is settled on the release's own id where it has one.
   */
  protected readCandidates (entry: JsonRecord): readonly CatalogRelease[] {
    const records: JsonRecord[] = []
    const latest = readRecord(entry, 'latestRelease')
    if (latest !== null) records.push(latest)
    const releases = entry['releases']
    if (Array.isArray(releases)) {
      for (const item of releases) {
        const record = asRecord(item)
        if (record !== null) records.push(record)
      }
    }

    const seen = new Set<string>()
    const candidates: CatalogRelease[] = []
    for (const record of records) {
      const identity = JSON.stringify(record['id'] ?? null)
      if (seen.has(identity)) continue
      seen.add(identity)
      candidates.push(this.readRelease(record))
    }
    return candidates
  }

  protected readRelease (release: JsonRecord): CatalogRelease {
    return {
      version: readString(release, 'version'),
      createdAt: readOptionalString(release, 'createdAt'),
      assets: this.readAssets(release)
    }
  }

  /**
   * The release's assets; one the catalog marks `launch: false` is download only.
   *
   * The kind is read by its WECP api 6 name, so an older engine's `cartridge` is `package`.
   */
  public readAssets (release: JsonRecord): CatalogAsset[] {
    const assets: CatalogAsset[] = []
    const listed = release['assets']
    if (!Array.isArray(listed)) return assets
    for (const item of listed) {
      const asset = asRecord(item)
      if (asset === null) continue
      assets.push({ kind: canonicalAssetKind(readString(asset, 'kind')), path: readString(asset, 'path'), launch: asset['launch'] !== false })
    }
    return assets
  }
}

/** A blank category is no category: the filter axis it would feed is hidden without one. */
function readCategory (software: JsonRecord): string | null {
  const category = (readOptionalString(software, 'category') ?? '').trim()
  return category.length > 0 ? category : null
}

/**
 * The `forkOf` block an engine from 5.6 sends, or null.
 *
 * Absent on older engines and null on a title that is no fork; a block without both a
 * name and an engine names nothing a person could look up, so it reads as none.
 */
function readForkParent (software: JsonRecord): ForkParent | null {
  const forkOf = readRecord(software, 'forkOf')
  if (forkOf === null) return null
  const name = (readOptionalString(forkOf, 'name') ?? '').trim()
  const engine = (readOptionalString(forkOf, 'engine') ?? '').trim()
  return name.length > 0 && engine.length > 0 ? { name, engine } : null
}

/**
 * The `tags` block an engine from 11.6 (WECP api 11) sends: tag key → value key.
 *
 * Absent on older engines, `{}` on a title with none. A pair whose key or value is not a
 * non-blank string names nothing the vocabulary could describe and is passed over.
 */
function readTags (software: JsonRecord): TagAssignment {
  const block = readRecord(software, 'tags')
  if (block === null) return NO_TAGS
  const tags: Record<string, string> = {}
  for (const [key, value] of Object.entries(block)) {
    if (typeof value !== 'string') continue
    const tag = key.trim()
    const chosen = value.trim()
    if (tag.length > 0 && chosen.length > 0) tags[tag] = chosen
  }
  return tags
}
