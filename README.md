# LoginApp

Simple React Native / Expo login UI with Firebase placeholders.

**Project layout**
- App.js, index.js — app entry
- src/
  - navigation/RootNavigator.js — app navigation
  - screens/ — `LoginScreen.js`, `RegisterScreen.js`, `ResetPasswordScreen.js`, `HomeScreen.js`
  - firebase.config.js — firebase config (placeholder)
  - styles.js — shared styles
- assets/background.png — app background image

**Prerequisites**
- Node.js (LTS) and npm
- Expo (use the local CLI via `npx expo`)

**Install**
```bash
cd loginapp
npm install
# Expo-managed native deps (already in package.json)
npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler
```

**Run**
```bash
# start Metro (clear cache)
npx expo start -c
# run on Android device/emulator
npx expo run:android
# or use the shortcuts in package.json
npm run android
```

**Notes / Considerations**
- Navigation: `@react-navigation/native` and `@react-navigation/native-stack` are installed and used in `src/navigation/RootNavigator.js`.
- Safe areas: app uses `react-native-safe-area-context` for `SafeAreaView`.
- Background image: placed at `assets/background.png` and used by screens in `src/screens/`.
- Firebase: `firebase` and `@react-native-firebase/*` packages are in `package.json` but authentication integration is left as TODOs in the screens.

**Editing styles / assets**
- Update shared styles in `src/styles.js`.
- Replace `assets/background.png` with your preferred image (keep same filename or update imports in screens).

**Troubleshooting**
- If bundler complains about missing native modules after installing, run `npx expo prebuild` or reinstall dependencies and restart Metro with `npx expo start -c`.
- If you change native dependencies and are not using Expo managed workflow, rebuild the native app.

**License**
- MIT (change as needed)
