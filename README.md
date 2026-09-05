# StudyQuest — Gamified Learning PWA

StudyQuest is a gamified learning application built with **Angular**, **Ionic**, **Firebase**, and **Capacitor**.

The project combines authentication, educational content, progress tracking, rewards, leaderboards, mock exams, profile management, and Progressive Web App support in a mobile-oriented learning experience.

---

## Overview

StudyQuest was developed as a practical full-stack frontend project focused on interactive learning.

Users can authenticate with Google, work through exercises, track completed activities, progress through learning content, earn rewards, compare progress through a leaderboard, and manage a personal profile.

The application uses Firebase Authentication and Firestore for cloud-backed identity and application data, while Angular and Ionic provide the client architecture and responsive interface.

---

## Main Features

### Google Authentication

StudyQuest uses Firebase Authentication with Google sign-in.

When a user signs in:

1. Firebase authenticates the Google account.
2. The application checks whether a corresponding Firestore user document exists.
3. A new user profile is created when necessary.
4. Existing learning progress is restored.
5. The user is redirected into the application.

User profiles include information such as:

- Firebase user ID
- username
- email
- profile picture
- school year
- group
- authentication state
- completed exercises

---

### Learning Content

The application contains structured educational content organized around:

- subjects
- chapters
- exercises
- levels
- quick review
- mock exams

Exercise data is loaded from Firestore and managed through Angular services.

Exercises can be filtered by:

- level
- subject
- completion status

The application tracks the current exercise and advances learners through the available content.

---

### Exercise Progress

Completed exercises are stored in the user profile.

Progress records connect the learner to:

- user ID
- subject ID
- chapter ID
- exercise ID

When an answer is correct, the application records completion and advances the learner.

Incorrect answers interact with the life-token system.

---

### Gamification

StudyQuest includes several gamification mechanisms designed to make learning more engaging.

These include:

- life tokens
- reward tokens
- badges
- trophies
- levels
- progress tracking
- leaderboard rankings

The leaderboard aggregates user reward information and presents comparative progress across users.

---

### Leaderboard

The leaderboard combines user and reward data to calculate entries containing:

- username
- token count
- badge count
- trophy count

This demonstrates reactive data composition using RxJS observables.

---

### Profile Management

Users have a personal profile backed by Firestore.

The project also integrates the **Capacitor Camera API**, allowing users to capture a new profile picture from a supported device.

The resulting image can then be saved as part of the user profile.

---

### Firebase / Firestore

Firestore is used as the application's primary cloud data store.

Application services handle data for areas such as:

- users
- exercises
- subjects
- chapters
- rewards
- progress-related state

A reusable Firestore service provides common operations for:

- loading collections
- adding documents
- updating documents
- deleting documents

---

### Progressive Web App

StudyQuest includes Angular service-worker support and PWA configuration.

The service worker is enabled for production builds and is configured to register after the application becomes stable.

The project also includes Firebase Hosting configuration for Single Page Application routing.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 18 | Application framework |
| TypeScript | Application logic |
| Ionic 8 | Responsive/mobile UI |
| Angular Material / CDK | UI components and utilities |
| Firebase Authentication | Google sign-in |
| Firebase Firestore | Cloud persistence |
| AngularFire | Angular/Firebase integration |
| RxJS | Reactive state and data flows |
| Capacitor 6 | Native-device integration |
| Capacitor Camera | Profile photo capture |
| Angular Service Worker | PWA support |
| Firebase Hosting | Web deployment configuration |
| SCSS | Application styling |

---

## Application Architecture

```text
                         ┌─────────────────────┐
                         │     Angular App     │
                         └──────────┬──────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
              Components         Services        Routing
                    │               │
                    │       ┌───────┼────────┐
                    │       │       │        │
                    ▼       ▼       ▼        ▼
                 Users   Exercises Rewards  Chapters
                    │       │       │        │
                    └───────┼───────┼────────┘
                            │
                            ▼
                     Firebase / Firestore
                            │
                 ┌──────────┴──────────┐
                 ▼                     ▼
          Firebase Auth          Cloud Data
                 │
                 ▼
           Google Sign-In
```

---

## Project Structure

```text
src/
└── app/
    ├── components/
    │   ├── adddata/
    │   ├── chapter-list/
    │   ├── exercise/
    │   ├── home/
    │   ├── leaderboard/
    │   ├── lifetokens/
    │   ├── login/
    │   ├── mockexam/
    │   ├── professor/
    │   ├── profile/
    │   ├── progress/
    │   ├── quickreview/
    │   ├── rewards/
    │   ├── select/
    │   ├── settings/
    │   ├── subject-list/
    │   └── update-notification/
    │
    ├── services/
    │   ├── auth/
    │   ├── chapters/
    │   ├── exercises/
    │   ├── firestore/
    │   ├── leaderboard/
    │   ├── lifetokenservice/
    │   ├── prof/
    │   ├── profile/
    │   ├── rewarrds/
    │   ├── subject-list/
    │   └── users/
    │
    ├── interfaces.ts
    ├── app.config.ts
    └── app.routes.ts
```

---

## Routes

The application includes routes for:

```text
/login
/home
/select
/leaderboard
/profile
```

Additional learning functionality is composed through application components and services.

---

## Running Locally

### Requirements

- Node.js
- npm

Clone the repository:

```bash
git clone https://github.com/Thomas170491/StudyQuest.git
cd StudyQuest
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Then open:

```text
http://localhost:4200/
```

---

## Production Build

Create a production build with:

```bash
npm run build
```

The current Angular configuration writes the production application under the project's `dist/` tree.

The build may display Ionic CSS optimizer warnings involving selectors such as `:host-context()` and `:dir()`. These are build-time optimizer warnings and do not prevent a successful build.

---

## Firebase Configuration

The application is configured to use:

- Firebase Authentication
- Firestore
- Firebase Hosting

Firebase browser configuration is intentionally client-side, as required by the Firebase web SDK.

Production security must therefore rely on correctly configured Firebase Authentication and **Firestore Security Rules**, rather than treating the browser configuration as a secret.

---

## Security and Maintenance

StudyQuest is an educational/portfolio application rather than a production-hardened learning platform.

Security-relevant implementation choices include:

- authentication through Firebase Authentication;
- user identity tied to Firebase UID values;
- user-specific progress stored in Firestore;
- external credentials not required for Google sign-in in application source beyond normal Firebase web configuration;
- controlled dependency versions rather than floating `latest` tooling dependencies.

A production deployment should additionally include reviewed Firestore Security Rules, stronger authorization controls for privileged content-management operations, expanded validation, improved error handling, and centralized logging.

---

## Dependency Maintenance

The project currently remains on the Angular 18 / Firebase 10 generation.

A production dependency audit reports remaining framework/transitive findings that require breaking upgrades to newer Angular, AngularFire, and Firebase major versions.

For this portfolio version, those upgrades are intentionally treated as future migration work rather than applied through forced dependency updates.

---

## Current Project Status

Core application functionality is implemented, including:

- Google authentication
- Firestore-backed users
- subjects and chapters
- exercises and answer checking
- completed-exercise tracking
- life tokens
- rewards
- leaderboards
- mock-exam and review components
- profile management
- device-camera integration
- PWA support
- Firebase Hosting configuration

The project remains a prototype and has areas that could be improved before production use.

---

## Future Improvements

Potential next steps include:

- migrate to newer Angular, AngularFire, and Firebase versions;
- add comprehensive Firestore Security Rules documentation;
- introduce route guards for authenticated and privileged application areas;
- expand automated unit and integration testing;
- improve error handling around Firestore operations;
- replace remaining browser alerts with application UI feedback;
- remove development `console.log` statements;
- strengthen TypeScript typing and reduce remaining `any` usage;
- improve offline learning behavior;
- add richer progress analytics;
- improve accessibility and responsive design;
- add CI/CD for build and test validation.

---

## What This Project Demonstrates

StudyQuest demonstrates practical experience with:

- Angular and TypeScript application development
- Ionic mobile-first UI architecture
- Firebase Authentication
- Google sign-in
- Firestore-backed application state
- reactive programming with RxJS
- reusable Angular services
- user progress tracking
- gamification systems
- leaderboard construction
- Progressive Web Apps
- Capacitor native-device APIs
- dependency troubleshooting and maintenance
- cloud-hosted frontend architecture

---

## Portfolio Context

StudyQuest is included as a supporting software-engineering project alongside my cybersecurity work.

It demonstrates experience building and maintaining an application involving **authentication, user identity, cloud data, client-side authorization concerns, third-party platform integration, and persistent user state**.

These application-development concepts complement cybersecurity work by providing practical exposure to the systems and trust boundaries that security teams need to assess and protect.