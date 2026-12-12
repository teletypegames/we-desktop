/**
 * The catalog's named tags: a fixed set of axes (*Origin*, *Content*), each with its own
 * values, that a title carries at most one value of per tag.
 *
 * The client knows no tag by name. Which tags there are, what they and their values are
 * called, and in which order they are shown all come from the catalog's vocabulary; a
 * title only says which value it has for which tag.
 */

/** One value a tag can take, as the vocabulary describes it. */
export interface TagValueDefinition {
  readonly key: string
  /** The full name — "AI-assisted content". */
  readonly label: string
  /** The text on a badge: the catalog's abbreviation — "AI/H"; its badge label, then the full name, where it gives none. */
  readonly badgeLabel: string
  /** A style hint ("ai", "hand"), or null where the catalog gives none. */
  readonly badge: string | null
}

/** One tag, its values in the catalog's display order. */
export interface TagDefinition {
  readonly key: string
  readonly label: string
  readonly values: readonly TagValueDefinition[]
}

/** The tags a title has set: tag key → value key. Empty where it has none or the engine cannot say. */
export type TagAssignment = Readonly<Record<string, string>>

/** One tag a title has set, with the vocabulary's words for it. */
export interface GameTag {
  readonly key: string
  readonly label: string
  readonly value: string
  readonly valueLabel: string
  readonly badgeLabel: string
  readonly badge: string | null
  /** Where the tag stands among the catalog's tags; the filter is drawn in this order. */
  readonly position: number
  /** Where the value stands among its tag's values. */
  readonly valuePosition: number
}

export const NO_TAGS: TagAssignment = {}
