# DumpDash — Driver App

The driver-facing mobile app for **DumpDash**, an on-demand junk removal and hauling service. This app gives drivers everything they need to onboard, accept jobs, complete pickups, and manage their performance and earnings.

> Part of the [DumpDash](../README.md) platform. See the [Customer App](../customer/README.md) for the companion booking experience.

## Key Features

**Onboarding**
- Account creation, login, and OTP verification
- Background check flow with pass/fail status screens
- Location and service-area setup

**Job Workflow**
- Live job marketplace to accept incoming work
- Guided step-by-step job flow: on the way → arrival → pickup photos → load documentation → completion
- Add-on identification, photo capture, and customer approval for extra items
- Post-job customer review and ratings

**Driver Tools**
- Performance dashboard and strike/violation tracking
- Automatic suspension and account-action-required alerts
- Document management (licenses, certifications, etc.)
- Booking history — completed and past jobs
- Payment and earnings history
- In-app notifications and support ticketing
- Profile, password, and settings management

## Tech Stack

- [React Native](https://reactnative.dev) + [Expo](https://expo.dev) (Expo Router / file-based navigation)
- TypeScript
- Zustand for state management
- React Hook Form + Zod for form handling and validation
- MMKV for local storage
- React Native Paper for UI components
- react-native-maps + expo-location for navigation and geolocation
- Real-time notifications via WebSocket
- Firebase (push notifications) and Google Sign-In integration
- i18next for internationalization

## Project Structure

```
app/            File-based routes (auth, tabs, jobs, driver-specific screens)
components/     Reusable UI components
constants/      App-wide constants
hooks/          Custom React hooks
services/       API clients (auth, driver, jobs, notifications, real-time) and schema validation
stores/         Zustand state stores
theme/          Design tokens and theming
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the app**

   ```bash
   npx expo start
   ```

   From the Expo CLI output, choose to open the app in a development build, an Android emulator, an iOS simulator, or Expo Go.

> Note: Native builds require valid Firebase configuration files (`google-services.json` for Android, `GoogleService-Info.plist` for iOS), which are provided per environment and are not included for public reference.

## Learn More

- [Expo documentation](https://docs.expo.dev)
- [Expo Router](https://docs.expo.dev/router/introduction)

## License

This project is proprietary software developed by [The Fabcode](https://thefabcode.com). See the [repository LICENSE](../LICENSE) for details.
