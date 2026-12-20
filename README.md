# NOMAD — Discover the World Differently 🌍

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/CSS_Modules-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS Modules" />
</p>

<p align="center">
  <strong>A modern travel discovery and trip-planning platform built for curious explorers.</strong>
</p>

<p align="center">
  Discover inspiring destinations, explore unique places to stay, organize your next adventure, and find stories that make you want to travel.
</p>

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Project Vision](#-project-vision)
- [Key Features](#-key-features)
  - [Home Page](#-home-page)
  - [Destinations](#-destinations)
  - [Stays](#-stays)
  - [Trip Planner](#-trip-planner)
  - [Travel Journal](#-travel-journal)
  - [Authentication](#-authentication)
- [User Experience](#-user-experience)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Application Routes](#-application-routes)
- [Authentication and Data Handling](#-authentication-and-data-handling)
- [Installation and Setup](#-installation-and-setup)
- [Available Scripts](#-available-scripts)
- [Development Workflow](#-development-workflow)
- [Design Philosophy](#-design-philosophy)
- [Project Goals](#-project-goals)
- [Future Improvements](#-future-improvements)
- [Known Limitations](#-known-limitations)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🌍 About the Project

**NOMAD** is a travel-oriented web application designed to make discovering new destinations and organizing journeys feel simple, inspiring, and enjoyable.

The platform brings together several important parts of the travel experience:

- Discovering destinations and interesting places.
- Exploring accommodation options.
- Finding inspiration through curated travel content.
- Organizing travel plans and itineraries.
- Saving interesting places for future adventures.
- Reading travel articles and guides.
- Creating an account and accessing authentication features.

Instead of treating every travel-related activity as a separate experience, NOMAD combines them into one cohesive interface.

The main idea is to create a digital space where users can move naturally from inspiration to exploration and from exploration to planning.

Whether someone is looking for a quiet coastal escape, a weekend in a historic city, or a completely new adventure, NOMAD is designed to help make that journey easier to imagine and organize.

### What makes NOMAD different?

NOMAD focuses on the experience of discovering a place rather than simply presenting a list of travel destinations.

The application combines editorial-style content, destination discovery, accommodation browsing, and trip organization in a consistent visual environment.

Its goal is to make travel planning feel less like completing a checklist and more like preparing for an experience worth remembering.

---

## 🎯 Project Vision

The vision behind NOMAD is to create a convenient and visually engaging platform that connects travel inspiration with practical planning tools.

The application is built around four main principles:

### 1. Discover

Help users find destinations, neighborhoods, attractions, and experiences they might not discover through traditional travel searches.

### 2. Explore

Provide an intuitive way to browse accommodation options, compare available information, and discover places worth visiting.

### 3. Plan

Bring travel-related information together in one place, allowing users to organize their itinerary, saved places, and reservations.

### 4. Experience

Present travel stories, guides, and recommendations that encourage users to explore the world with curiosity.

---

## ✨ Key Features

NOMAD is organized into several independent pages, each responsible for a specific part of the travel experience.

### 🏠 Home Page

**Route:** `/`

The home page introduces the NOMAD experience and serves as the main entry point into the application.

It combines visual storytelling with navigation to the platform's main sections.

Main elements include:

- Travel-focused hero section.
- Featured destination content.
- Curated places and experiences.
- Accommodation inspiration.
- Travel planning information.
- Additional promotional and informational sections.
- Navigation to other parts of the application.

The home page is designed to communicate the project's identity immediately and encourage visitors to continue exploring.

### 🗺️ Destinations

**Route:** `/destinations`

The Destinations page is dedicated to discovering places worth traveling to.

It presents curated destination-related content and helps users explore locations through different perspectives.

Features and sections include:

- Destination-focused content.
- Location and neighborhood inspiration.
- Curated places and experiences.
- Local recommendations.
- Travel guide information.
- Visually organized destination cards and sections.

The goal is to make destination discovery more engaging and help users find inspiration beyond the most obvious tourist attractions.

### 🏨 Stays

**Route:** `/stays`

The Stays page provides an interface for exploring accommodation options.

It is designed to make browsing and narrowing down accommodation choices more convenient.

Available functionality includes:

- Accommodation cards.
- Price filtering.
- Accommodation type filtering.
- Neighborhood filtering.
- Amenities filtering.
- Sorting by price.
- Sorting by rating.
- Grid view.
- Map-oriented view interface.
- Accommodation information displayed in an organized layout.

Users can combine different filters to narrow the displayed results and find accommodation options that better match their preferences.

The filtering and sorting functionality is handled on the client side using React state and derived data.

### 🧭 Trip Planner

**Route:** `/trip-planner`

Trip Planner is the organizational part of NOMAD.

It provides a dedicated space for managing the information associated with a planned journey.

The page includes several travel-planning sections:

#### Trip Overview

A general overview of the trip and its main information.

#### Itinerary

A structured representation of planned activities and travel days.

#### Saved Places

A section for keeping interesting locations and experiences together.

#### Reservations

An area for organizing reservation-related information.

#### Sharing and Printing

The interface includes functionality for copying a shareable link and printing the trip plan.

The main purpose of this page is to bring important trip information into one organized workspace.

### 📰 Travel Journal

**Route:** `/journal`

The Journal page introduces the editorial side of NOMAD.

It is designed as a travel magazine experience where users can discover articles, recommendations, guides, and destination-related stories.

Features include:

- Featured editorial content.
- Article cards.
- Article categories.
- Category filtering.
- Editor's Picks section.
- Load More functionality.
- Newsletter subscription interface.
- Navigation to individual articles.

The Journal is intended to provide more than basic destination information. It creates an additional layer of inspiration through travel stories and curated recommendations.

#### Individual Journal Articles

**Route:** `/journal/:slug`

Every article has its own dynamic route based on its slug.

This approach allows the application to display different articles through a reusable page structure instead of creating a separate React component for every article.

The article route makes the Journal section easier to extend with additional content.

### 🔐 Authentication

**Login route:** `/login`

**Registration route:** `/register`

NOMAD includes a client-side authentication experience with separate registration and login interfaces.

#### Registration

Users can create an account by providing the required registration information.

The registration interface includes:

- Input validation.
- Required field validation.
- Email validation.
- Password validation.
- Password strength indication.
- User feedback for invalid input.
- Account creation through the authentication context.

#### Login

The login page provides an interface for existing users to access their accounts.

It includes:

- Email input.
- Password input.
- Input validation.
- Authentication error handling.
- Remember Me functionality.
- Session persistence.

#### Authentication Context

Authentication logic is separated from the visual components through a dedicated React Context.

This helps keep authentication-related operations centralized and makes the application easier to maintain.

---

## 🧩 User Experience

NOMAD is designed around a straightforward user journey.

A typical user flow looks like this:

1. Open the home page and discover the platform.
2. Explore available destinations.
3. Browse accommodation options.
4. Read travel articles and local guides.
5. Open the trip planner.
6. Organize an itinerary and saved places.
7. Register or log in to access the authentication experience.

The application uses React Router to provide navigation between pages without requiring a full browser reload for every route transition.

The Header and Footer are hidden on authentication pages to keep the login and registration experience focused.

---

## 🛠️ Technology Stack

The project uses modern frontend technologies and a component-based architecture.

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| JavaScript ES6+ | Application logic |
| Vite 8 | Development server and build tooling |
| React Router DOM 7 | Client-side routing |
| CSS Modules | Component-scoped styling |
| React Context API | Shared authentication state |
| Web Crypto API | Client-side password hashing |
| Local Storage | Persistent local application data |
| Session Storage | Session-related data |
| npm | Package management |

### React

React is used to build the interface through reusable components and page-level structures.

The application separates UI elements into smaller components to improve readability, maintainability, and reusability.

### Vite

Vite provides the development environment and production build process.

It offers fast startup, efficient development feedback, and a modern frontend toolchain.

### React Router DOM

React Router handles navigation and dynamic routes.

It allows the application to display different pages based on the current URL while preserving a single-page application experience.

### CSS Modules

CSS Modules are used to organize component styles.

Each component can have its own styling file, helping prevent accidental class-name conflicts and keeping styles close to the components they belong to.

### React Context API

The Context API provides a centralized way to share authentication state and related functionality across the application.

### Web Crypto API

The authentication implementation uses the browser's Web Crypto API for client-side password hashing.

---

## 🏗️ Project Architecture

NOMAD follows a component-based React architecture.

The application is divided into several logical areas:

- **Pages** — complete route-level views.
- **Components** — reusable interface elements and page sections.
- **Context** — shared application state and authentication logic.
- **Data** — structured content used by the application.
- **Assets** — images and other static resources.

This structure makes it easier to locate functionality, update individual sections, and expand the application without placing everything inside a single large component.

### Architectural Principles

The project follows several practical frontend development principles:

- Reusable components instead of duplicated UI.
- Separation of page-level and component-level responsibilities.
- Scoped styling through CSS Modules.
- Centralized authentication logic.
- Declarative navigation through React Router.
- State-driven interface updates.
- Clear separation between content and presentation where appropriate.

### Example Project Structure

The following is a conceptual overview of the application's organization. Exact filenames and folders may evolve during development.

```text
NOMAD/
│
├── public/
│   └── Static public assets
│
├── src/
│   │
│   ├── assets/
│   │   └── Images and visual resources
│   │
│   ├── components/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Home/
│   │   ├── Destinations/
│   │   ├── Stay/
│   │   ├── TripPlanner/
│   │   └── Journal/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Destinations/
│   │   ├── Stays/
│   │   ├── TripPlanner/
│   │   ├── Journal/
│   │   ├── Login/
│   │   └── Register/
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── data/
│   │   └── Application data
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## 🧭 Application Routes

The application uses React Router DOM for client-side navigation.

| Route | Page | Description |
|---|---|---|
| `/` | Home | Main landing page |
| `/destinations` | Destinations | Discover travel destinations |
| `/stays` | Stays | Browse accommodation |
| `/trip-planner` | Trip Planner | Organize a journey |
| `/journal` | Journal | Explore travel articles |
| `/journal/:slug` | Journal Article | Read an individual article |
| `/login` | Login | Access an existing account |
| `/register` | Register | Create a new account |

---

## 🔒 Authentication and Data Handling

NOMAD includes a demonstration authentication system implemented on the frontend.

Authentication logic is managed through the application's Auth Context.

### Registration Flow

The registration process follows these general steps:

1. The user enters registration information.
2. The form validates the provided values.
3. The authentication context processes the registration request.
4. Password data is hashed using the browser's Web Crypto API.
5. Account information is stored in browser storage.
6. The user receives feedback about the registration result.

### Login Flow

The login process includes:

1. Collecting the user's email and password.
2. Checking the provided credentials.
3. Verifying the password hash.
4. Creating a local session.
5. Persisting the session according to the Remember Me setting.

### Password Hashing

The implementation uses PBKDF2 with SHA-256 and 150,000 iterations through the Web Crypto API.

This demonstrates an important concept in authentication: passwords should not be stored as plain text.

### Login Attempt Limiting

The current client-side implementation also includes a basic login attempt limitation mechanism.

It tracks repeated failed login attempts and applies a temporary restriction after five attempts within a 15-minute period.

### Important Security Note

**NOMAD's current authentication system is a frontend demonstration, not a production-ready authentication service.**

Although password hashing and basic attempt limiting are implemented, browser storage and client-side authentication cannot provide the same security guarantees as a properly designed backend.

For a production application, authentication should be handled by a trusted server with secure session management, server-side validation, HTTPS, appropriate cookie settings, and a persistent database.

Do not use the current demonstration authentication system to protect real sensitive information.

---

## 🚀 Installation and Setup

Want to run NOMAD locally?

Follow the instructions below.

### Prerequisites

Before getting started, make sure you have:

- Node.js installed.
- npm available in your terminal.
- Git installed.
- A modern web browser.
- A code editor such as Visual Studio Code.

### 1. Clone the Repository

```bash
git clone https://github.com/LoReXyS/NOMAD.git
```

### 2. Navigate to the Project Directory

```bash
cd NOMAD
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

After the development server starts, open the local URL displayed in your terminal.

The default Vite development address is usually:

```text
http://localhost:5173/
```

You can now explore NOMAD in your browser.

---

## 📜 Available Scripts

The project includes the following npm scripts:

| Command | Description |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check the codebase |

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Quality Check

```bash
npm run lint
```

---

## 🎨 Design Philosophy

The visual direction of NOMAD is inspired by modern travel editorials, independent travel magazines, and thoughtfully designed digital experiences.

The design aims to balance aesthetics with usability.

### Visual Identity

The interface focuses on:

- Travel-inspired visual storytelling.
- Strong typography and readable content.
- Large destination imagery.
- Clear information hierarchy.
- Spacious layouts.
- Consistent component styling.
- Intuitive navigation.
- Carefully organized content sections.

### Layout and Components

The interface is built from reusable sections and components.

This approach makes it possible to maintain consistent visual patterns across the Home, Destinations, Stays, Trip Planner, and Journal pages.

### User Interface Priorities

The main UI priorities are:

1. Clarity — users should understand the purpose of each section.
2. Consistency — similar elements should behave and look alike.
3. Accessibility — controls and content should remain understandable and usable.
4. Responsiveness — layouts should adapt to different screen sizes.
5. Simplicity — unnecessary visual complexity should be avoided.

---

## 📱 Responsive Design

Responsive behavior is an important part of the development direction.

The interface should remain usable across:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile devices.

Responsive implementation focuses on:

- Flexible content containers.
- Adaptive grids.
- Appropriate spacing at different viewport widths.
- Readable typography.
- Navigation that works on smaller screens.
- Images that scale without breaking the layout.
- Controls that remain convenient to interact with on touch devices.

---

## 🧪 Development Workflow

The application is developed using a modern React and Vite workflow.

The general development process includes:

1. Creating reusable React components.
2. Separating page-level views from smaller UI elements.
3. Implementing styling through CSS Modules.
4. Connecting components through props and React state.
5. Managing shared authentication state through Context.
6. Configuring routes through React Router.
7. Testing application behavior in the browser.
8. Running lint checks and production builds.

### Code Organization

Each major UI component can maintain its own JavaScript and CSS files.

This keeps the application organized and makes individual components easier to update.

### State Management

Local component state is used for interactive UI functionality, including filtering, sorting, selection, and interface controls.

The Context API is used where state needs to be shared across multiple parts of the application.

---

## 🎯 Project Goals

NOMAD is intended to demonstrate practical frontend development skills through a multi-page application.

The project brings together several areas of frontend engineering:

- Building a multi-page React application.
- Creating reusable component structures.
- Working with dynamic routing.
- Implementing interactive interfaces.
- Managing application state.
- Creating filtering and sorting functionality.
- Handling form validation.
- Implementing a demonstration authentication flow.
- Working with browser storage.
- Organizing styles with CSS Modules.
- Structuring a growing frontend codebase.
- Building a consistent visual experience across multiple pages.

The project also provides an opportunity to practice turning a design concept into a functional application.

---

## 🛣️ Future Improvements

NOMAD has room to grow beyond its current frontend implementation.

The following features represent possible future development directions.

### Backend and Infrastructure

- [ ] Build a dedicated backend API.
- [ ] Introduce a database for persistent user information.
- [ ] Implement server-side authentication.
- [ ] Add secure session management.
- [ ] Introduce environment-based configuration.
- [ ] Add centralized error handling.

### User Accounts

- [ ] User profile pages.
- [ ] Profile editing.
- [ ] Account settings.
- [ ] Password recovery.
- [ ] Email verification.
- [ ] User preferences.

### Travel Discovery

- [ ] Search destinations.
- [ ] Advanced destination filtering.
- [ ] Destination detail pages.
- [ ] Interactive maps.
- [ ] Location-based recommendations.
- [ ] More detailed accommodation information.

### Trip Planning

- [ ] Create and edit multiple trips.
- [ ] Save itineraries permanently.
- [ ] Add and remove itinerary activities.
- [ ] Manage reservations.
- [ ] Share trips with other users.
- [ ] Collaborative trip planning.
- [ ] Export itineraries to PDF.

### Journal

- [ ] Search articles.
- [ ] Individual article bookmarking.
- [ ] Reading progress.
- [ ] More editorial categories.
- [ ] Improved newsletter integration.
- [ ] Content management system integration.

### Quality and Performance

- [ ] Automated component testing.
- [ ] End-to-end testing.
- [ ] Improved accessibility.
- [ ] Image optimization.
- [ ] Performance monitoring.
- [ ] SEO improvements.
- [ ] Progressive Web App support.

---

## ⚠️ Known Limitations

NOMAD is currently a frontend-focused project.

Some functionality is implemented as a client-side experience and should not be interpreted as a fully connected commercial travel service.

Current limitations include:

- Authentication is implemented locally in the browser.
- Accommodation content is demonstration data.
- Trip-planning information is not connected to a production backend.
- Reservations are organizational interface elements, not live booking transactions.
- The map-oriented accommodation view is an interface feature and should not be assumed to provide live geographic data.
- Newsletter functionality is presented as a frontend interface unless connected to an external service.

These limitations provide clear opportunities for future development.

---

## 🤝 Contributing

Suggestions, improvements, and constructive feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the updated application.
5. Run the lint command.
6. Commit your changes.
7. Open a Pull Request.

Example:

```bash
git checkout -b feature/your-feature
git add .
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

Please keep changes consistent with the existing component structure and coding style.

---

## 📄 License

This project is available for educational and portfolio demonstration purposes.

No specific open-source license is currently declared in the repository. Please contact the repository owner before redistributing or commercially using project assets and content.

---

## 👨‍💻 Author

**Danylo Lishchuk**

Frontend Developer | React Enthusiast

GitHub: [@LoReXyS](https://github.com/LoReXyS)

Project Repository: [NOMAD](https://github.com/LoReXyS/NOMAD)

---

<p align="center">
  <strong>Made with curiosity, creativity, and a passion for building the web.</strong>
</p>

<p align="center">
  <em>Explore more. Travel further. Discover differently.</em>
</p>

---

# 🇺🇦 NOMAD — Відкривай світ по-іншому 🌍

<p align="center">
  <strong>Сучасна платформа для пошуку подорожей, відкриття нових місць та планування власних пригод.</strong>
</p>

<p align="center">
  Відкривай цікаві напрямки, досліджуй унікальні місця для проживання, організовуй наступну подорож та знаходь історії, які надихають вирушити у світ.
</p>

---

## 📖 Зміст

- [Про проєкт](#-про-проєкт)
- [Ідея та концепція](#-ідея-та-концепція)
- [Основні можливості](#-основні-можливості)
  - [Головна сторінка](#-головна-сторінка)
  - [Напрямки](#-напрямки)
  - [Житло](#-житло)
  - [Планувальник подорожей](#-планувальник-подорожей)
  - [Журнал подорожей](#-журнал-подорожей)
  - [Авторизація](#-авторизація)
- [Користувацький досвід](#-користувацький-досвід)
- [Технології](#-технології)
- [Архітектура проєкту](#-архітектура-проєкту)
- [Маршрути](#-маршрути-застосунку)
- [Авторизація та робота з даними](#-авторизація-та-робота-з-даними)
- [Встановлення та запуск](#-встановлення-та-запуск)
- [Доступні команди](#-доступні-команди)
- [Дизайн-концепція](#-дизайн-концепція)
- [Адаптивність](#-адаптивність)
- [Процес розробки](#-процес-розробки)
- [Цілі проєкту](#-цілі-проєкту)
- [Майбутні покращення](#-майбутні-покращення)
- [Відомі обмеження](#-відомі-обмеження)
- [Участь у розробці](#-участь-у-розробці)
- [Ліцензія](#-ліцензія)
- [Автор](#-автор)

---

## 🌍 Про проєкт

**NOMAD** — це вебзастосунок, присвячений подорожам, пошуку нових напрямків та організації майбутніх пригод.

Головна мета проєкту — об'єднати різні етапи планування подорожі в одному зручному та візуально привабливому інтерфейсі.

Платформа поєднує:

- Пошук цікавих туристичних напрямків.
- Відкриття нових місць та локацій.
- Перегляд варіантів проживання.
- Пошук натхнення через тематичні статті.
- Створення та організацію планів подорожей.
- Збереження цікавих місць.
- Роботу з інформацією про заплановані поїздки.
- Реєстрацію та вхід до облікового запису.

Замість того щоб розділяти всі ці можливості між різними сервісами, NOMAD намагається об'єднати їх у цілісну систему.

Ідея полягає у створенні цифрового простору, де користувач може природно перейти від натхнення до дослідження, а від дослідження — до планування власної подорожі.

Незалежно від того, чи користувач шукає спокійний відпочинок біля моря, вихідні в історичному місті або зовсім нову пригоду, NOMAD покликаний зробити процес пошуку та організації подорожі простішим.

### Чим цікавий NOMAD?

Основний акцент зроблено не просто на відображенні списку туристичних напрямків, а на самому досвіді відкриття нових місць.

Застосунок поєднує редакційний стиль подачі інформації, дослідження напрямків, перегляд житла та інструменти планування.

Мета — зробити планування подорожі не звичайним заповненням списку справ, а підготовкою до незабутнього досвіду.

---

## 🎯 Ідея та концепція

Концепція NOMAD полягає у створенні зручної платформи, яка об'єднує натхнення для подорожей із практичними інструментами їх організації.

Проєкт побудований навколо чотирьох основних принципів.

### 1. Discover — Відкривай

Допомагати користувачам знаходити цікаві напрямки, райони, визначні місця та враження, які можуть залишитися непоміченими під час звичайного пошуку подорожей.

### 2. Explore — Досліджуй

Надавати інтуїтивно зрозумілий спосіб перегляду варіантів проживання, порівняння доступної інформації та пошуку місць, які варті відвідування.

### 3. Plan — Плануй

Об'єднувати інформацію про майбутню подорож в одному місці, дозволяючи організовувати маршрут, збережені локації та інформацію про бронювання.

### 4. Experience — Відчувай

Показувати історії, путівники та рекомендації, які мотивують відкривати світ і знаходити власні враження.

---

## ✨ Основні можливості

NOMAD складається з декількох окремих сторінок, кожна з яких відповідає за певну частину користувацького досвіду.

### 🏠 Головна сторінка

**Маршрут:** `/`

Головна сторінка знайомить користувача з платформою NOMAD та є основною точкою входу до застосунку.

Вона поєднує візуальну подачу контенту з навігацією до основних розділів.

Основні елементи:

- Головний туристичний блок.
- Рекомендовані напрямки.
- Підібрані місця та враження.
- Натхнення для пошуку житла.
- Інформація про планування подорожей.
- Додаткові інформаційні та промоційні секції.
- Навігація до інших сторінок застосунку.

Завдання головної сторінки — одразу передати стиль та ідею проєкту й зацікавити користувача подальшим дослідженням платформи.

### 🗺️ Напрямки

**Маршрут:** `/destinations`

Сторінка Destinations присвячена відкриттю нових місць, які варто відвідати.

Вона представляє тематичний туристичний контент і допомагає досліджувати локації з різних сторін.

Основні можливості та секції:

- Контент, присвячений туристичним напрямкам.
- Натхнення для відвідування районів та локацій.
- Підібрані місця та враження.
- Локальні рекомендації.
- Інформація з туристичних путівників.
- Візуально організовані картки та секції.

Мета сторінки — зробити пошук напрямків цікавішим і допомогти користувачам знаходити натхнення за межами найбільш очевидних туристичних маршрутів.

### 🏨 Житло

**Маршрут:** `/stays`

Сторінка Stays призначена для перегляду доступних варіантів проживання.

Інтерфейс створений для зручного пошуку та звуження списку варіантів відповідно до потреб користувача.

Реалізовані можливості:

- Картки варіантів проживання.
- Фільтрація за ціною.
- Фільтрація за типом житла.
- Фільтрація за районом.
- Фільтрація за зручностями.
- Сортування за ціною.
- Сортування за рейтингом.
- Перегляд у вигляді сітки.
- Інтерфейс перегляду карти.
- Структуроване відображення інформації про житло.

Користувач може комбінувати різні фільтри, щоб отримати більш відповідний список варіантів.

Логіка фільтрації та сортування реалізована на стороні клієнта за допомогою стану React та похідних даних.

### 🧭 Планувальник подорожей

**Маршрут:** `/trip-planner`

Trip Planner — це організаційна частина NOMAD.

Сторінка створює окремий простір для роботи з інформацією, пов'язаною із запланованою подорожжю.

Вона складається з декількох основних розділів.

#### Trip Overview — Огляд подорожі

Загальний огляд подорожі та її основної інформації.

#### Itinerary — Маршрут

Структуроване представлення запланованих активностей та днів подорожі.

#### Saved Places — Збережені місця

Розділ для зберігання цікавих локацій та вражень.

#### Reservations — Бронювання

Місце для організації інформації, пов'язаної з бронюваннями.

#### Sharing and Printing — Поширення та друк

Інтерфейс містить можливість скопіювати посилання для поширення та роздрукувати план подорожі.

Основне завдання сторінки — об'єднати важливу інформацію про поїздку в одному організованому просторі.

### 📰 Журнал подорожей

**Маршрут:** `/journal`

Journal — це редакційна частина NOMAD.

Сторінка створена у форматі туристичного журналу, де користувачі можуть знаходити статті, рекомендації, путівники та історії, пов'язані з подорожами.

Основні можливості:

- Головна рекомендована стаття.
- Картки статей.
- Категорії матеріалів.
- Фільтрація за категоріями.
- Розділ Editor's Picks.
- Кнопка Load More.
- Інтерфейс підписки на розсилку.
- Перехід до окремих статей.

Journal покликаний надавати більше, ніж звичайну інформацію про туристичні напрямки. Він створює додатковий рівень натхнення завдяки історіям, рекомендаціям та редакційним добіркам.

#### Окремі статті журналу

**Маршрут:** `/journal/:slug`

Кожна стаття має власний динамічний маршрут, який формується на основі її slug.

Такий підхід дозволяє відображати різні статті за допомогою спільної структури React-компонента, не створюючи окрему сторінку для кожного матеріалу.

Це робить розділ Journal зручнішим для подальшого розширення та додавання нового контенту.

### 🔐 Авторизація

**Маршрут входу:** `/login`

**Маршрут реєстрації:** `/register`

NOMAD містить клієнтський інтерфейс авторизації з окремими сторінками реєстрації та входу.

#### Реєстрація

Користувач може створити обліковий запис, заповнивши необхідні реєстраційні поля.

Форма реєстрації містить:

- Валідацію введених даних.
- Перевірку обов'язкових полів.
- Перевірку електронної пошти.
- Перевірку пароля.
- Індикатор надійності пароля.
- Повідомлення про помилки.
- Створення облікового запису через контекст авторизації.

#### Вхід

Сторінка Login надає можливість існуючим користувачам отримати доступ до свого облікового запису.

Реалізовані елементи:

- Поле електронної пошти.
- Поле пароля.
- Валідація введених даних.
- Обробка помилок авторизації.
- Функція Remember Me.
- Збереження сесії.

#### Auth Context

Логіка авторизації відокремлена від візуальних компонентів за допомогою окремого React Context.

Це дозволяє централізувати операції, пов'язані з авторизацією, та спрощує підтримку застосунку.

---

## 🧩 Користувацький досвід

NOMAD побудований навколо простого та зрозумілого сценарію взаємодії.

Типовий шлях користувача:

1. Відкрити головну сторінку та познайомитися з платформою.
2. Дослідити доступні туристичні напрямки.
3. Переглянути варіанти проживання.
4. Прочитати статті та локальні путівники.
5. Відкрити планувальник подорожей.
6. Організувати маршрут та збережені місця.
7. Зареєструватися або увійти до облікового запису.

Для навігації між сторінками використовується React Router. Це дозволяє переходити між маршрутами без повного перезавантаження браузера.

Header та Footer приховуються на сторінках авторизації, щоб користувач міг зосередитися на вході або реєстрації.

---

## 🛠️ Технології

Проєкт використовує сучасні frontend-технології та компонентний підхід до побудови інтерфейсу.

| Технологія | Призначення |
|---|---|
| React 19 | Створення користувацького інтерфейсу |
| JavaScript ES6+ | Логіка застосунку |
| Vite 8 | Сервер розробки та інструменти збірки |
| React Router DOM 7 | Навігація між сторінками |
| CSS Modules | Ізольована стилізація компонентів |
| React Context API | Спільний стан авторизації |
| Web Crypto API | Хешування паролів на стороні клієнта |
| Local Storage | Локальне збереження даних |
| Session Storage | Зберігання даних сесії |
| npm | Керування залежностями |

### React

React використовується для побудови інтерфейсу за допомогою повторно використовуваних компонентів та структур сторінок.

Інтерфейс розділений на невеликі компоненти, що покращує читабельність, підтримку та повторне використання коду.

### Vite

Vite забезпечує середовище розробки та процес створення production-збірки.

Він надає швидкий запуск, зручний зворотний зв'язок під час розробки та сучасний інструментарій frontend-розробника.

### React Router DOM

React Router відповідає за навігацію та динамічні маршрути.

Завдяки цьому застосунок може відображати різні сторінки залежно від URL, зберігаючи досвід використання Single Page Application.

### CSS Modules

CSS Modules використовуються для організації стилів компонентів.

Кожен компонент може мати власний файл стилів. Це допомагає уникати конфліктів назв класів та зберігати стилі поруч із відповідними компонентами.

### React Context API

Context API забезпечує централізований спосіб передачі стану авторизації та пов'язаних функцій між різними частинами застосунку.

### Web Crypto API

У реалізації авторизації використовується Web Crypto API браузера для хешування паролів на стороні клієнта.

---

## 🏗️ Архітектура проєкту

NOMAD використовує компонентну архітектуру React.

Застосунок розділений на декілька логічних частин:

- **Pages** — повноцінні сторінки, пов'язані з маршрутами.
- **Components** — повторно використовувані елементи інтерфейсу та секції сторінок.
- **Context** — спільний стан застосунку та логіка авторизації.
- **Data** — структуровані дані, які використовуються застосунком.
- **Assets** — зображення та інші статичні ресурси.

Така структура спрощує пошук потрібної функціональності, оновлення окремих секцій та розширення застосунку без необхідності зберігати всю логіку в одному великому компоненті.

### Основні принципи архітектури

Під час розробки використовуються такі практичні принципи:

- Повторне використання компонентів замість дублювання інтерфейсу.
- Розділення відповідальності між сторінками та компонентами.
- Ізольована стилізація за допомогою CSS Modules.
- Централізована логіка авторизації.
- Декларативна навігація через React Router.
- Оновлення інтерфейсу відповідно до стану React.
- Розділення контенту та представлення там, де це доцільно.

### Приклад структури проєкту

Нижче наведено концептуальну структуру організації застосунку. Назви файлів та папок можуть змінюватися в процесі розробки.

```text
NOMAD/
│
├── public/
│   └── Публічні статичні ресурси
│
├── src/
│   │
│   ├── assets/
│   │   └── Зображення та графічні ресурси
│   │
│   ├── components/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Home/
│   │   ├── Destinations/
│   │   ├── Stay/
│   │   ├── TripPlanner/
│   │   └── Journal/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Destinations/
│   │   ├── Stays/
│   │   ├── TripPlanner/
│   │   ├── Journal/
│   │   ├── Login/
│   │   └── Register/
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── data/
│   │   └── Дані застосунку
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## 🧭 Маршрути застосунку

Для навігації використовується React Router DOM.

| Маршрут | Сторінка | Опис |
|---|---|---|
| `/` | Home | Головна сторінка |
| `/destinations` | Destinations | Пошук туристичних напрямків |
| `/stays` | Stays | Перегляд варіантів проживання |
| `/trip-planner` | Trip Planner | Організація подорожі |
| `/journal` | Journal | Перегляд туристичних статей |
| `/journal/:slug` | Journal Article | Окрема стаття |
| `/login` | Login | Вхід до облікового запису |
| `/register` | Register | Створення облікового запису |

---

## 🔒 Авторизація та робота з даними

NOMAD містить демонстраційну систему авторизації, реалізовану на стороні frontend.

Логіка авторизації керується через Auth Context застосунку.

### Процес реєстрації

Реєстрація відбувається за таким принципом:

1. Користувач вводить реєстраційні дані.
2. Форма перевіряє правильність введеної інформації.
3. Контекст авторизації обробляє запит на реєстрацію.
4. Дані пароля хешуються за допомогою Web Crypto API браузера.
5. Інформація про обліковий запис зберігається у сховищі браузера.
6. Користувач отримує повідомлення про результат реєстрації.

### Процес входу

Авторизація включає такі етапи:

1. Отримання електронної пошти та пароля.
2. Перевірка введених облікових даних.
3. Перевірка хешу пароля.
4. Створення локальної сесії.
5. Збереження сесії відповідно до налаштування Remember Me.

### Хешування паролів

У реалізації використовується PBKDF2 із SHA-256 та 150 000 ітерацій через Web Crypto API.

Це демонструє важливий принцип роботи з авторизацією: паролі не повинні зберігатися у відкритому вигляді.

### Обмеження спроб входу

У поточній клієнтській реалізації також передбачений базовий механізм обмеження невдалих спроб авторизації.

Він відстежує повторні невдалі спроби входу та застосовує тимчасове обмеження після п'яти спроб протягом 15 хвилин.

### Важливе зауваження щодо безпеки

**Поточна система авторизації NOMAD є демонстраційною frontend-реалізацією, а не повноцінною production-системою безпеки.**

Попри використання хешування паролів та базового обмеження спроб входу, зберігання даних у браузері та клієнтська авторизація не забезпечують такого рівня захисту, як правильно реалізований backend.

Для реального комерційного застосунку авторизацію потрібно перенести на сервер із безпечним керуванням сесіями, серверною валідацією, HTTPS, налаштуваннями cookie та постійною базою даних.

Не варто використовувати поточну демонстраційну систему для захисту реальної конфіденційної інформації.

---

## 🚀 Встановлення та запуск

Хочеш запустити NOMAD локально?

Виконай наведені нижче кроки.

### Необхідні інструменти

Перед початком переконайся, що у тебе встановлені:

- Node.js.
- npm.
- Git.
- Сучасний веббраузер.
- Редактор коду, наприклад Visual Studio Code.

### 1. Клонування репозиторію

```bash
git clone https://github.com/LoReXyS/NOMAD.git
```

### 2. Перехід до папки проєкту

```bash
cd NOMAD
```

### 3. Встановлення залежностей

```bash
npm install
```

### 4. Запуск сервера розробки

```bash
npm run dev
```

### 5. Відкриття застосунку

Після запуску сервера відкрий локальну адресу, яку покаже термінал.

Стандартна адреса Vite зазвичай виглядає так:

```text
http://localhost:5173/
```

Тепер можна переглядати NOMAD у браузері.

---

## 📜 Доступні команди

У проєкті передбачені такі npm-команди:

| Команда | Призначення |
|---|---|
| `npm run dev` | Запуск локального сервера розробки |
| `npm run build` | Створення production-збірки |
| `npm run preview` | Локальний перегляд production-збірки |
| `npm run lint` | Перевірка коду за допомогою ESLint |

### Розробка

```bash
npm run dev
```

### Production-збірка

```bash
npm run build
```

### Перегляд production-збірки

```bash
npm run preview
```

### Перевірка якості коду

```bash
npm run lint
```

---

## 🎨 Дизайн-концепція

Візуальний напрямок NOMAD натхненний сучасними туристичними редакційними виданнями, незалежними travel-журналами та продуманими цифровими інтерфейсами.

Дизайн має поєднувати естетику зі зручністю використання.

### Візуальна ідентичність

Основна увага приділяється:

- Візуальному сторітелінгу, пов'язаному з подорожами.
- Виразній типографіці та читабельному контенту.
- Великим фотографіям туристичних напрямків.
- Зрозумілій ієрархії інформації.
- Просторим макетам.
- Послідовному стилю компонентів.
- Інтуїтивно зрозумілій навігації.
- Продуманій організації контенту.

### Макети та компоненти

Інтерфейс складається з повторно використовуваних компонентів та секцій.

Це дозволяє підтримувати однакові візуальні принципи на сторінках Home, Destinations, Stays, Trip Planner та Journal.

### Основні пріоритети інтерфейсу

1. Зрозумілість — користувач має розуміти призначення кожної секції.
2. Послідовність — схожі елементи повинні мати однакову поведінку та стиль.
3. Доступність — елементи керування та контент мають залишатися зрозумілими й зручними.
4. Адаптивність — макети повинні підлаштовуватися під різні розміри екранів.
5. Простота — зайвої візуальної складності варто уникати.

---

## 📱 Адаптивність

Адаптивна поведінка є важливою частиною напрямку розробки NOMAD.

Інтерфейс має залишатися зручним на:

- Настільних комп'ютерах.
- Ноутбуках.
- Планшетах.
- Мобільних пристроях.

Під час адаптації враховуються:

- Гнучкі контейнери контенту.
- Адаптивні сітки.
- Відповідні відступи для різних розмірів екрана.
- Читабельна типографіка.
- Навігація, зручна на невеликих екранах.
- Масштабування зображень без порушення макета.
- Елементи керування, зручні для сенсорної взаємодії.

---

## 🧪 Процес розробки

Застосунок розробляється з використанням сучасного frontend-підходу на основі React та Vite.

Загальний процес розробки включає:

1. Створення повторно використовуваних React-компонентів.
2. Відокремлення сторінок від невеликих UI-елементів.
3. Реалізацію стилів за допомогою CSS Modules.
4. Поєднання компонентів через props та стан React.
5. Керування спільним станом авторизації через Context.
6. Налаштування маршрутів за допомогою React Router.
7. Перевірку поведінки застосунку в браузері.
8. Запуск перевірок коду та production-збірки.

### Організація коду

Кожен великий UI-компонент може мати окремі файли JavaScript та CSS.

Це дозволяє зберігати структуру проєкту зрозумілою та спрощує оновлення окремих компонентів.

### Керування станом

Локальний стан компонентів використовується для інтерактивної функціональності інтерфейсу, зокрема фільтрації, сортування, вибору елементів та керування UI.

Context API використовується там, де стан потрібно розділяти між декількома частинами застосунку.

---

## 🎯 Цілі проєкту

NOMAD створюється як практичний frontend-проєкт, який демонструє навички розробки багатосторінкового React-застосунку.

Проєкт об'єднує декілька важливих напрямків frontend-розробки:

- Створення багатосторінкових React-застосунків.
- Побудова повторно використовуваної компонентної структури.
- Робота з динамічною маршрутизацією.
- Реалізація інтерактивних інтерфейсів.
- Керування станом застосунку.
- Створення функціональності фільтрації та сортування.
- Валідація форм.
- Реалізація демонстраційного процесу авторизації.
- Робота зі сховищами браузера.
- Організація стилів за допомогою CSS Modules.
- Побудова структури frontend-коду, який можна розширювати.
- Створення послідовного візуального досвіду на різних сторінках.

Проєкт також дає можливість практикувати перетворення дизайн-концепції на функціональний вебзастосунок.

---

## 🛣️ Майбутні покращення

NOMAD має потенціал для розвитку за межами поточної frontend-реалізації.

Нижче наведені можливі напрямки подальшої розробки.

### Backend та інфраструктура

- [ ] Створення окремого backend API.
- [ ] Підключення бази даних для постійного збереження інформації.
- [ ] Реалізація серверної авторизації.
- [ ] Безпечне керування сесіями.
- [ ] Конфігурація через environment variables.
- [ ] Централізована обробка помилок.

### Облікові записи користувачів

- [ ] Сторінки профілю користувача.
- [ ] Редагування профілю.
- [ ] Налаштування облікового запису.
- [ ] Відновлення пароля.
- [ ] Підтвердження електронної пошти.
- [ ] Персональні налаштування користувача.

### Пошук подорожей

- [ ] Пошук туристичних напрямків.
- [ ] Розширена фільтрація напрямків.
- [ ] Окремі сторінки напрямків.
- [ ] Інтерактивні карти.
- [ ] Рекомендації на основі розташування.
- [ ] Детальніша інформація про житло.

### Планування подорожей

- [ ] Створення та редагування декількох подорожей.
- [ ] Постійне збереження маршрутів.
- [ ] Додавання та видалення активностей.
- [ ] Керування бронюваннями.
- [ ] Поширення подорожей між користувачами.
- [ ] Спільне планування подорожей.
- [ ] Експорт маршрутів у PDF.

### Journal

- [ ] Пошук статей.
- [ ] Додавання статей до закладок.
- [ ] Відстеження прогресу читання.
- [ ] Додаткові редакційні категорії.
- [ ] Покращена інтеграція розсилки.
- [ ] Інтеграція системи керування контентом.

### Якість та продуктивність

- [ ] Автоматизоване тестування компонентів.
- [ ] End-to-end тестування.
- [ ] Покращення доступності.
- [ ] Оптимізація зображень.
- [ ] Моніторинг продуктивності.
- [ ] SEO-покращення.
- [ ] Підтримка Progressive Web App.

---

## ⚠️ Відомі обмеження

NOMAD наразі є frontend-орієнтованим проєктом.

Частина функціональності реалізована як клієнтський демонстраційний досвід і не повинна сприйматися як повністю підключений комерційний туристичний сервіс.

Поточні обмеження:

- Авторизація реалізована локально у браузері.
- Інформація про житло є демонстраційними даними.
- Дані планувальника не підключені до production backend.
- Розділ бронювання є організаційним елементом інтерфейсу, а не системою реальних транзакцій.
- Інтерфейс карти для житла не слід сприймати як джерело актуальних географічних даних.
- Функціональність розсилки представлена frontend-інтерфейсом, якщо не підключений зовнішній сервіс.

Ці обмеження визначають конкретні напрямки подальшого розвитку проєкту.

---

## 🤝 Участь у розробці

Пропозиції, покращення та конструктивні відгуки вітаються.

Якщо хочеш долучитися до проєкту:

1. Зроби Fork репозиторію.
2. Створи нову гілку.
3. Внеси необхідні зміни.
4. Перевір оновлений застосунок.
5. Запусти команду lint.
6. Створи commit.
7. Відкрий Pull Request.

Приклад:

```bash
git checkout -b feature/your-feature
git add .
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

Будь ласка, дотримуйся наявної структури компонентів та стилю написання коду.

---

## 📄 Ліцензія

Проєкт доступний для освітніх цілей та демонстрації навичок у портфоліо.

Наразі в репозиторії не зазначено конкретної open-source ліцензії. Перед повторним поширенням або комерційним використанням ресурсів та контенту проєкту зв'яжися з його власником.

---

## 👨‍💻 Автор

**Danylo Lishchuk**

Frontend Developer | React Enthusiast

GitHub: [@LoReXyS](https://github.com/LoReXyS)

Репозиторій проєкту: [NOMAD](https://github.com/LoReXyS/NOMAD)

---

<p align="center">
  <strong>Створено з цікавістю, креативністю та любов'ю до веброзробки.</strong>
</p>

<p align="center">
  <em>Досліджуй більше. Подорожуй далі. Відкривай по-новому.</em>
</p>
