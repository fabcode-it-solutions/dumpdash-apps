# DumpDash — Customer App

The customer-facing mobile app for **DumpDash**, an on-demand junk removal and hauling service. This app lets customers sign up, book a pickup, and track their driver in real time — all from their phone.

> Part of the [DumpDash](../README.md) platform. See the [Driver App](../driver/README.md) for the companion driver experience.

## Key Features

- **Onboarding & Authentication** — sign up, login, OTP verification, and password recovery
- **Home Dashboard** — quick access to booking and account details from the main tab
- **Account Settings** — manage profile and preferences
- **Booking & Tracking** *(in progress)* — request a pickup and follow its status end-to-end

## Tech Stack

- [React Native](https://reactnative.dev) + [Expo](https://expo.dev) (Expo Router / file-based navigation)
- TypeScript
- Zustand for state management
- React Hook Form + Zod for form handling and validation
- MMKV for local storage
- React Native Paper for UI components
- i18next for internationalization

## Project Structure

```
app/            File-based routes (auth flow, tabs, modals)
components/     Reusable UI components
constants/      App-wide constants
hooks/          Custom React hooks
services/       API clients, auth, and schema validation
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

## Learn More

- [Expo documentation](https://docs.expo.dev)
- [Expo Router](https://docs.expo.dev/router/introduction)

## License

This project is proprietary software developed by [The Fabcode](https://thefabcode.com). See the [repository LICENSE](../LICENSE) for details.
