# DumpDash

DumpDash is an on-demand junk removal and hauling platform that connects customers who need items picked up with a network of vetted drivers. This repository contains the two mobile applications that power the platform, both built with React Native and Expo for a fast, native experience on iOS, Android, and the web.

## Applications

| App | Description |
|---|---|
| [`customer/`](./customer) | The app customers use to book pickups, track their driver in real time, and manage their account. |
| [`driver/`](./driver) | The app drivers use to receive job offers, navigate to pickups, document their work, and manage their earnings and performance. |

## Product Overview

**For customers**, DumpDash makes getting rid of unwanted items as simple as booking a ride:
- Quick sign-up and secure authentication (email/OTP, social sign-in)
- Book a pickup in a few taps
- Live tracking of the assigned driver
- Simple, transparent pricing

**For drivers**, DumpDash provides a complete toolkit for running a hauling job from start to finish:
- Driver onboarding with background check integration
- Real-time job offers and a driver marketplace
- Guided in-job workflow: on-the-way, arrival, pickup photos, load documentation, and add-on approvals
- Customer review and job completion flow
- Performance tracking, strike system, and earnings/payment history
- In-app support and notifications

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev) + [Expo](https://expo.dev) (file-based routing via `expo-router`)
- **Language:** TypeScript
- **State Management:** Zustand
- **Forms & Validation:** React Hook Form + Zod
- **Storage:** MMKV (fast, encrypted on-device storage)
- **UI:** React Native Paper
- **Maps & Location:** react-native-maps, expo-location
- **Notifications:** expo-notifications, real-time sockets
- **Internationalization:** i18next

## Repository Structure

Each app is a self-contained Expo project with its own dependencies, configuration, and build setup. See each app's README for setup instructions specific to that project:

- [Customer App README](./customer/README.md)
- [Driver App README](./driver/README.md)

## License

This repository is provided for **viewing and reference purposes only** as part of a portfolio review. It is proprietary software — see [LICENSE](./LICENSE) for full terms. No part of this code may be copied, modified, or reused without prior written permission from The Fabcode.

---

Developed by [The Fabcode](https://thefabcode.com).
