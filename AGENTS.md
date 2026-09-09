# Agents.md - Development Guide for Nora

## Project Overview

Nora is a social network browser app for Android, iOS, and Desktop that wraps SNS websites in webviews with additional features like ad blocking, multi-account support, and customization options.

**Supported SNS**: Bluesky, Facebook, Instagram, LinkedIn, Reddit, Threads, TikTok, Tumblr, VK, X (Twitter)

## Technologies & Stack

### Mobile (React Native / Expo)
- **Framework**: React Native 0.86 with Expo SDK 57
- **Language**: TypeScript (strict mode)
- **Styling**: NativeWind v4 (Tailwind CSS for React Native)
- **State Management**: Legend State v3 (observable patterns)
- **Navigation**: React Navigation v7 + Expo Router (file-based routing)
- **Backend**: Supabase (authentication, data sync)
- **Build**: Expo prebuild for native code generation

### Desktop (Electron)
- **Framework**: Electron 39 with electron-vite
- **UI**: Radix UI Themes
- **Build**: electron-builder
- **Renderer**: React with Vite

### Package Manager
- **Bun** (required >= 1.3.0) - Do NOT use npm/yarn/pnpm

## Useful Commands

### Initial Setup
```bash
bun link              # Link local packages (required before first install)
bun install           # Install all dependencies
```

### Development
```bash
bun dev               # Bundle content scripts with watch mode (for webview injection)
bun start             # Start Expo dev server
bun run android       # Build and run on Android (fullDebug variant)
bun run ios           # Build and run on iOS
bun run lint          # Run ESLint
```

### Content Script Bundling
```bash
bun bundle            # Bundle content/main.ts -> assets/scripts/main.bjs (browser target)
bun bundle:es         # Alternative bundling with esbuild
```

### Desktop Development
```bash
cd desktop
bun dev               # Start Electron dev server with HMR
bun build             # Build for production
bun build:win         # Build for Windows
bun build:mac         # Build for macOS
bun build:linux       # Build for Linux
bun lint              # Lint desktop code
```

### Version Management
```bash
bun run bump          # Increment version and versionCode, regenerate Android prebuild
```

### Production Build (CI)
```bash
bun bundle:es                                           # Bundle content scripts
bun expo prebuild -p android --clean --no-install        # Generate native Android code
cd android && ./gradlew assembleFullRelease --stacktrace # Build release APK
```

## Project Structure

```
nora/
├── app/                    # Expo Router pages (file-based routing)
│   ├── _layout.tsx         # Root layout with SafeAreaProvider
│   ├── index.tsx           # Main entry page
│   └── global.css          # Global Tailwind styles
├── components/             # Reusable React Native UI components
│   ├── button/             # Button components
│   ├── header/             # Header/toolbar components
│   ├── modal/              # Modal dialogs
│   ├── tab/                # Tab-related components
│   └── view/               # View components
├── states/                 # Legend State observables (global state)
│   ├── settings.ts         # App settings with MMKV persistence
│   ├── auth.ts             # Authentication state (Supabase)
│   ├── tabs.ts             # Browser tabs state
│   ├── tab-groups.ts       # Tab grouping logic
│   ├── bookmarks.ts        # Bookmarks state
│   └── ui.ts               # UI state (drawer, modals)
├── lib/                    # Utility functions & business logic
│   ├── utils.ts            # Common utilities (genId, clsx, etc.)
│   ├── i18n.ts             # Internationalization setup
│   ├── supabase/           # Supabase client & queries
│   ├── query/              # TanStack Query setup
│   ├── settings/           # Settings-related utilities
│   └── hooks/              # Custom React hooks
├── content/                # Scripts injected into webviews
│   ├── main.ts             # Entry point for injected scripts
│   ├── ad.ts               # Ad blocking logic
│   ├── css.ts              # CSS injection
│   └── script.ts           # Additional script injection
├── modules/                # Native modules (Expo modules)
│   └── nora-view/          # Custom WebView module
├── plugins/                # Expo config plugins
├── assets/                 # Static assets (images, scripts)
├── locales/                # i18n translation files
├── scripts/                # Build & utility scripts
├── desktop/                # Electron desktop app
│   ├── src/
│   │   ├── main/           # Electron main process
│   │   ├── renderer/       # React renderer
│   │   └── preload/        # Preload scripts
│   └── package.json
├── android/                # Generated Android native code (gitignored)
├── ios/                    # Generated iOS native code (gitignored)
├── fastlane/               # Fastlane deployment configs
└── metadata/               # App store metadata & screenshots
```

## Coding Best Practices

### TypeScript
- **Strict mode is enabled** - All code must be fully typed
- Use proper type annotations, avoid `any` when possible
- Prefer interfaces over types for object shapes
- Use `type` for unions, intersections, and computed types

### React Native / Expo
- Use **Expo Router** for navigation (file-based routing in `app/`)
- Components should be functional with hooks
- Use `Platform.OS` for platform-specific code
- Prefer `react-native` APIs over third-party alternatives when possible
- Use `.android.ts`, `.ios.ts`, `.web.ts` suffixes for platform-specific files

### Styling with NativeWind
- Use Tailwind CSS classes via `className` prop
- Dark mode: use `dark:` prefix (class-based dark mode)
- Custom colors defined in `tailwind.config.js`
- For platform-specific styles, use inline styles or platform files

### State Management with Legend State
- State files are in `states/` directory
- Use `observable()` to create reactive state
- Use `syncObservable()` for persistence (MMKV)
- Access state with `state$.property.get()` and set with `.set()`
- Follow the normalize pattern for data validation on load

### Content Scripts (WebView Injection)
- Entry point: `content/main.ts`
- Bundled to `assets/scripts/main.bjs`
- Injected into webviews for ad blocking and feature enhancement
- Use `window.Nora` API to communicate with React Native
- Keep injected code minimal and performant

### File Naming Conventions
- Components: `PascalCase.tsx` (e.g., `NouText.tsx`)
- Utilities: `camelCase.ts` (e.g., `utils.ts`)
- State files: `camelCase.ts` (e.g., `settings.ts`)
- Platform-specific: `filename.platform.ts` (e.g., `toast.android.ts`)
- Test files: `filename.test.ts`

### Code Style
- **Prettier**: No semicolons, single quotes, 120 char line width
- **ESLint**: Expo config with React hooks rules
- Use trailing commas (except in function parameters)
- 2-space indentation
- Use `const` by default, `let` when reassignment is needed

### Import Conventions
- Use `@/` alias for root imports (e.g., `@/lib/utils`)
- Use `@renderer/` alias in desktop renderer code
- Group imports: React/React Native → Third-party → Local
- Use named exports over default exports

## Performance Guidelines

### React Native
- Use `React.memo()` for expensive components
- Avoid inline functions in render
- Use `useMemo` and `useCallback` appropriately
- Prefer `FlatList` over `ScrollView` for lists
- Use `react-native-reanimated` for animations

### WebView
- Minimize injected script size
- Use efficient DOM selectors for ad blocking
- Debounce mutation observers
- Clean up event listeners properly

### State
- Use selective subscriptions with Legend State
- Avoid unnecessary re-renders
- Batch state updates when possible

## Testing

### Running Tests
```bash
# Unit tests
bun test

# Lint
bun run lint

# Type checking (desktop)
cd desktop && bun run typecheck
```

### Test File Location
- Co-located with source files: `filename.test.ts`
- Use `.test.ts` suffix

## Git Workflow

### Branch Naming
- `feature/description` - New features
- `fix/description` - Bug fixes
- `release-desktop` - Desktop release branch

### Commit Messages
- Use conventional commits format
- Examples:
  - `feat: add bookmark sync`
  - `fix: resolve ad blocking on Instagram`
  - `chore: update dependencies`

## Environment Variables

### Development
- Create `.env.local` for local environment variables
- Never commit `.env.local` to version control

### Build Configuration
- `app.config.ts` contains Expo configuration
- Version info imported from `package.json`
- `versionCode` (Android) and `buildNumber` (iOS) must be incremented for releases

## Common Patterns

### Observable State Pattern
```typescript
// states/example.ts
import { observable } from '@legendapp/state'
import { syncObservable } from '@legendapp/state/sync'
import { ObservablePersistMMKV } from '@legendapp/state/persist-plugins/mmkv'

interface Store {
  // state properties
  data: string
  // methods
  setData: (value: string) => void
}

export const example$ = observable<Store>({
  data: '',
  setData: (value) => {
    example$.data.set(value)
  },
})

syncObservable(example$, {
  persist: {
    name: 'example',
    plugin: ObservablePersistMMKV,
  },
})
```

### Platform-Specific Files
```typescript
// toast.ts (web)
export const showToast = (message: string) => {
  // Web implementation
}

// toast.android.ts
export const showToast = (message: string) => {
  // Android implementation using ToastAndroid
}

// toast.ios.ts
export const showToast = (message: string) => {
  // iOS implementation
}
```

## CI/CD

### GitHub Actions
- `build.yml` - Builds Android APK on tag push
- `release-desktop.yml` - Builds desktop apps for all platforms
- Uses `bun` for all Node.js operations

### Build Artifacts
- Android: `android/app/build/outputs/apk/`
- Desktop: `desktop/dist/`

## Security Considerations

- Never commit secrets or API keys
- Use environment variables for sensitive data
- Supabase keys are safe to expose (row-level security)
- Content scripts run in webview context - validate all inputs
- Use HTTPS for all network requests in production

## Troubleshooting

### Common Issues
1. **Bun install fails**: Run `bun link` first to set up local packages
2. **Android build fails**: Run `bun expo prebuild -p android --clean`
3. **Content scripts not updating**: Clear browser cache or rebuild with `bun bundle`
4. **Type errors**: Run `bun run lint` or check TypeScript config

### Useful Debug Commands
```bash
# Check Expo doctor
npx expo doctor

# Clear Metro cache
npx expo start --clear

# Regenerate native code
bun expo prebuild --clean
```

## Translation

- Translations managed via [Weblate](https://hosted.weblate.org/projects/nora)
- Locale files in `locales/` directory
- Use `expo-localization` and `i18next` for i18n
- Supported locales: ar, de, el, en, es, et, fr, it, ko, lv, pl, pt, pt-BR, ru, sv, tr, uk, vi, zh-Hans, zh-Hant

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [Legend State Documentation](https://legendapp.com/)
- [Electron Documentation](https://www.electronjs.org/docs)
