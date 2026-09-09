import { NativeModule, requireNativeModule } from 'expo'
import type { ProfileCookie } from '@/lib/cookies'

declare class NoraViewModule extends NativeModule {
  clearProfileData(profile: string): Promise<void>
  clearHostData(profile: string, host: string): Promise<void>
  getCookies(url: string, profile?: string | null): Promise<string>
  getProfileCookies(profile: string): Promise<ProfileCookie[]>
  openExternalUrl(url: string): Promise<boolean>
  reloadBlocklistFromDisk?(enabled: boolean, revision: number): Promise<boolean>
  reloadBlocklistFromSourceFiles?(enabled: boolean, revision: number): Promise<boolean>
  setSettings(settings: object): void
  setBlocklist(blocklist: object): void
  setLocaleStrings(strings: object): void
  translateText(text: string, targetLanguage: string): Promise<{ text: string; sourceLanguage?: string }>
  getTranslationSupportedLanguages(): Promise<string[]>
}

const NoraViewStub = {
  clearProfileData: async () => {},
  clearHostData: async () => {},
  getCookies: async () => '',
  getProfileCookies: async () => [],
  openExternalUrl: async () => false,
  setSettings: () => {},
  setBlocklist: () => {},
  setLocaleStrings: () => {},
  translateText: async (text: string) => ({ text, sourceLanguage: undefined }),
  getTranslationSupportedLanguages: async () => [] as string[],
  addListener: () => ({ remove: () => {} }),
  removeListeners: () => {},
} as unknown as NoraViewModule

let NoraViewNative: NoraViewModule
try {
  NoraViewNative = requireNativeModule<NoraViewModule>('NoraView')
} catch {
  if (__DEV__) {
    console.warn('[nora] NoraView native module unavailable. Using stub.')
  }
  NoraViewNative = NoraViewStub
}

export default NoraViewNative
