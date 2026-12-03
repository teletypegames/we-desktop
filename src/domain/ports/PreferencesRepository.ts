import type { Preferences } from '@/domain/models/Preferences'

export interface PreferencesRepository {
  read: () => Preferences
  write: (preferences: Preferences) => void
}
