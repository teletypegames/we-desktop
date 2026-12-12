/** How a title runs: unpacked on this machine, or served as a web build. */
export type GameModeDto = 'app' | 'web'

/**
 * Whether this person can install this title.
 *
 * Separate from `installable`, which is about the machine. A title can have a perfectly
 * good build for this architecture and still not be yours.
 *
 *   - `open`           — nothing to own; install it
 *   - `entitled`       — owned; install it
 *   - `purchasable`    — not owned, and here is the price
 *   - `signInRequired` — the catalog would say, if it knew who was asking
 */
export type AccessVerdictDto = 'open' | 'entitled' | 'purchasable' | 'signInRequired'

/** Why a title cannot be installed on this machine. */
export type UnavailableReasonDto = 'platformOff' | 'hostAsset' | 'noAsset' | 'vetoed'

/** The title an entry was forked from, as the window shows it. */
export interface ForkParentDto {
  readonly name: string
  /** The parent engine's host, already taken out of its URL. */
  readonly engineHost: string
}

/**
 * One named tag a title has set, in the catalog's words.
 *
 * The badge shows `badgeLabel` (the catalog's abbreviation where it gives one), its tooltip `label: valueLabel`; `badge` is the catalog's
 * style hint. The positions are the catalog's order, which the badges and the filter keep.
 */
export interface GameTagDto {
  readonly key: string
  readonly label: string
  readonly value: string
  readonly valueLabel: string
  readonly badgeLabel: string
  readonly badge: string | null
  readonly position: number
  readonly valuePosition: number
}

/**
 * A catalog entry as the window needs it.
 *
 * Deliberately free of filesystem paths: what to launch is resolved in the main
 * process from the store's own state, so the window never learns where anything
 * lives and cannot be talked into opening it.
 */
export interface GameDto {
  readonly name: string
  readonly title: string
  readonly platform: string
  /** The platform's display name, from the catalog; the raw name where it has none. */
  readonly platformLabel: string
  readonly version: string
  readonly mode: GameModeDto
  readonly kind: string
  readonly description: string
  readonly author: string
  /** The catalog's genre, or null where it names none; the category axis of the filter. */
  readonly category: string | null
  /** The catalog's own label for the category; the chip shows this and filters by the key. */
  readonly categoryLabel: string | null
  /** Absolute, already resolved against the catalog's base URL. */
  readonly imageUrl: string | null
  /** Null where the title is no fork, or its engine is too old to say. */
  readonly forkOf: ForkParentDto | null
  /** The named tags the title has set, in the catalog's order; empty where none. */
  readonly tags: readonly GameTagDto[]
  readonly installed: boolean
  readonly updateAvailable: boolean
  readonly installedVersion: string | null
  readonly launchable: boolean
  /** True for a download-only title: its action opens the folder it was installed into. */
  readonly downloadOnly: boolean
  /** False for a title this machine cannot install; it is listed all the same. */
  readonly installable: boolean
  readonly unavailableReason: UnavailableReasonDto | null
  readonly unavailableDetail: string | null
  readonly accessVerdict: AccessVerdictDto
  /** Already formatted for the window's locale; null where there is no price to show. */
  readonly priceLabel: string | null
  /** Opened in the person's own browser. Null where the catalog named none. */
  readonly purchaseUrl: string | null
}
