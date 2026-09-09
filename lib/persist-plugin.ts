import { ObservablePersistAsyncStorage } from '@legendapp/state/persist-plugins/async-storage'

let PersistPlugin = ObservablePersistAsyncStorage

try {
  // react-native-mmkv requires NitroModules, unavailable in Expo Go
  const mod = require('@legendapp/state/persist-plugins/mmkv')
  PersistPlugin = mod.ObservablePersistMMKV
} catch {
  // Fall back to AsyncStorage for Expo Go / environments without MMKV
}

export { PersistPlugin }
