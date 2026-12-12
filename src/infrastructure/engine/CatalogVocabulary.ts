import type {
  GameTag, TagAssignment, TagDefinition, TagValueDefinition
} from '@/domain/models/CatalogTag'

/**
 * What the catalog calls its categories and its named tags, and which of its statuses a
 * store lists.
 *
 * Read from `GET /api/software/vocabulary` (WarpEngine 0.13); an engine without the
 * endpoint leaves every key as its own label, which is what the cards showed before.
 * The statuses' labels are not needed — the client's status axis is about this machine
 * (installed, updates), not about the catalog's words — but their `defaultVisible` is:
 * a store whose config names no statuses lists the ones the catalog marks visible.
 *
 * The named tags (WarpEngine 11.6) are kept in the catalog's display order. An engine
 * without them has none, and a title's tags then describe as nothing at all.
 */
export class CatalogVocabulary {
  public constructor (
    private readonly categories: Readonly<Record<string, string>>,
    private readonly visibleStatuses: readonly string[] | null = null,
    private readonly tags: readonly TagDefinition[] = [],
    private readonly listsByRule: boolean = false
  ) {}

  public describeCategory (key: string): string {
    const label = this.categories[key]
    return label !== undefined && label.length > 0 ? label : key
  }

  /**
   * A title's tags with the vocabulary's words, in the vocabulary's order.
   *
   * Only what the vocabulary knows is described: a tag or value it does not name — a
   * stale cache, a half-deployed catalog — is left out rather than shown as a bare key.
   */
  public describeTags (assignment: TagAssignment): readonly GameTag[] {
    const described: GameTag[] = []
    this.tags.forEach((tag: TagDefinition, position: number): void => {
      const chosen = assignment[tag.key]
      if (chosen === undefined) return
      const valuePosition = tag.values.findIndex((value: TagValueDefinition): boolean => value.key === chosen)
      const value = tag.values[valuePosition]
      if (value === undefined) return
      described.push({
        key: tag.key,
        label: tag.label,
        value: value.key,
        valueLabel: value.label,
        badgeLabel: value.badgeLabel,
        badge: value.badge,
        position,
        valuePosition
      })
    })
    return described
  }

  /**
   * The statuses to filter by here: the config's own choice if it made one; none on a
   * catalog that applies its own listing rule (WECP api 12, whose vocabulary has
   * `audiences`), which may have no status at all; else the ones the vocabulary marks
   * visible, else released and archived — what the engine listed before catalogs could say.
   */
  public resolveStatuses (configured: readonly string[] | null): readonly string[] {
    if (configured !== null) return configured
    if (this.listsByRule) return []
    return this.visibleStatuses ?? FALLBACK_STATUSES
  }
}

export const FALLBACK_STATUSES: readonly string[] = ['released', 'archived']

export const NO_VOCABULARY = new CatalogVocabulary({})
