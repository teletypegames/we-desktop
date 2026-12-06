/**
 * What one catalog's server says about itself.
 *
 * This is how the client stops being built for a particular store. Whether there is a
 * sign-in here, where it lives, whether any title can be gated — all of it used to be
 * knowledge the client would have had to carry, and a client that carries it works for
 * exactly one catalog. Now the server answers, and the same binary serves any of them.
 *
 * Every field is optional in practice: an engine older than 0.5 has no descriptor at
 * all, and `DEFAULT_SERVICE_DESCRIPTOR` is what that means — a plain catalog, nothing
 * gated, nobody to sign in as. That is what this client always assumed.
 */
export interface ServiceDescriptor {
  readonly engineVersion: string | null
  /** Whether any title in this catalog can require an entitlement. */
  readonly catalogGated: boolean
  /** Null where the server offers no sign-in, which is most of them. */
  readonly auth: AuthDescriptor | null
  /**
   * The version of the engine's Admin API (WarpEngine 1.0), or null where it is off.
   * The client administers nothing; this is here so the log can say what it talks to.
   */
  readonly adminApiVersion: number | null
  /**
   * The catalog API (WECP) the server speaks, `api.version` in the descriptor, or null
   * where it does not say. Only the log reads it.
   */
  readonly apiVersion: number | null
  /**
   * The feeds the server publishes its catalog through: this API, the Directory
   * shelves, Assembly64, forks, ActivityPub. The client installs from none of them but
   * its own; the list is carried so the descriptor is read whole and nothing in it is
   * mistaken for an error.
   */
  readonly feeds: readonly FeedDescriptor[]
}

/** What a feed can do, in the order the server lists them. */
export const FEED_CAPABILITIES = ['static', 'dynamic', 'pushing', 'receiving'] as const

export type FeedCapability = typeof FEED_CAPABILITIES[number]

/**
 * One element of the descriptor's `feeds`.
 *
 * WECP api 9 gave every feed an audience, its capabilities and the version of its own
 * contract. An api 8 server sends none of them, which reads as no capabilities and no
 * version: the feed is there, nothing more is claimed about it. A type or a field this
 * client does not know is carried as it came or left out, never refused.
 */
export interface FeedDescriptor {
  /** The feed's own name; the type's name unless the server gave it another. */
  readonly key: string
  /** `wecp`, `directory`, `assembly64`, `forks`, `activity_pub`, or one added later. */
  readonly type: string
  /** Who may read it: `public` in a public descriptor; null before api 9. */
  readonly audience: string | null
  readonly capabilities: readonly FeedCapability[]
  /** The version of the feed's own contract; null before api 9. */
  readonly version: number | null
}

export interface AuthDescriptor {
  /** The device authorization grant, for a client with no browser of its own. */
  readonly device: DeviceAuthDescriptor
}

export interface DeviceAuthDescriptor {
  /** Where to ask for a code pair. */
  readonly authorizeUrl: string
  /** Where to poll for the token. */
  readonly tokenUrl: string
  /** Where to throw the token away again. */
  readonly revokeUrl: string | null
  /** Where a person takes the code, opened in their own browser. */
  readonly verificationUrl: string
  /** Seconds the server asks the client to wait between polls. */
  readonly interval: number
}

export const DEFAULT_SERVICE_DESCRIPTOR: ServiceDescriptor = {
  engineVersion: null,
  catalogGated: false,
  auth: null,
  adminApiVersion: null,
  apiVersion: null,
  feeds: []
}
