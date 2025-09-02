# MMT Nest Assessment Candidate Portal

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install Dependencies](#Install-dependencies)
- [Running the App](#running-the-app)
  - [Development Environment](#development-environment)
  - [Staging Environment](#staging-environment)
  - [Production Environment](#production-environment)
- [Building the App](#building-the-app)
  - [Development Environment](#development-environment)
  - [Staging Environment](#staging-environment)
  - [Production Environment](#production-environment)
- [File Structure](#file-structure)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 14 or higher)
- [Yarn](https://classic.yarnpkg.com/en/docs/install/) (or npm, though Yarn is recommended)

### Install dependencies

```bash
yarn install
```

## Running the App

### Development Environment

To start the development server, run:

```bash
yarn dev
```

or

```bash
yarn run start-dev
```

This will start the Vite development server, and you can view the application in your browser at http://localhost:3000.

### Staging Environment

To start the staging server, run:

```bash
yarn run start-staging
```

### Production Environment

To start the staging server, run:

```bash
yarn run start-prod
```

## Building the App

### Development Environment

To build the application for development, run:

```bash
yarn run build-dev
```

This will create an optimized production build in the dist directory.

### Staging Environment

To build the application for staging, run:

```bash
yarn run build-staging
```

### Production Environment

To build the application for production, run:

```bash
yarn build
```

or

```bash
yarn run build-prod
```

## File Structure

Here's a detailed breakdown of the project's file structure:

```bash
repository-name/
│
├── public/
│   ├── manifest.json
│   ├── favicon.ico
│   └── ...
│
├── doc/
│   ├── Git_Doc.md
│   ├── Alert_Doc.md
│   └── ...
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── ...
│   │
│   ├── components/
│   │   ├── Header/
│   │   ├── Footer/
│   │   └── ...
│   │
│   ├── constants/
│   │   ├── apiUrlConstants.js
│   │   ├── imageConstants.js
│   │   ├── linksConstants.js
│   │   └── ...
│   │
│   ├── contexts/
│   │   ├── AlertContext.jsx
│   │   ├── ThemeContext.js
│   │   └── ...
│   │
│   ├── lang/
│   │   ├── locales/
│   │   │   ├── en_US.json
│   │   │   └── ...
│   │   └── i18n.js
│   │
│   ├── layouts/
│   │   ├── AuthLayout.jsx
│   │   ├── ProtectedLayout.jsx
│   │   └── ...
│   │
│   ├── hooks/
│   │   ├── useContextStore.js
│   │   ├── useLocalStorage.js
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   └── ...
│   │   ├── common/
│   │   │   └── ...
│   │   ├── error/
│   │   │   └── ...
│   │   ├── (route-pages)/
│   │   │   └── ...
│   │   └── ...
│   │
│   ├── routes/
│   │   ├── private/
│   │   │   └── (private-routes)
│   │   ├── CommonRoutes.jsx
│   │   ├── AuthRoutes.jsx
│   │   └── index.jsx
│   │
│   ├── settings/
│   │   ├── ErrorSettings.jsx
│   │   ├── LanguageSettings.jsx
│   │   ├── LayoutSettings.jsx
│   │   ├── MetaSettings.jsx
│   │   └── ...
│   │
│   ├── services/
│   │   ├── api/
│   │   │   └── ...
│   │   ├── utils/
│   │   │   └── ...
│   │   └── ...
│   │
│   ├── theme/
│   │   ├── colors/
│   │   │   └── AppColors.jsx
│   │   ├── css/
│   │   │   └── ...
│   │   ├── styles/
│   │   │   └── ...
│   │   └── CustomTheme.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env.development
├── .env.production
├── .env.staging
├── ChangeLog.md
├── .gitignore
├── package.json
├── README.md
└── ...
```

## Technologies Used

- React js
- Vite js
- Material UI

## Contributing

Contributions are welcome! Please fork the repository and create a pull request for any proposed changes. Be sure to adhere to the project's coding standards and guidelines.
