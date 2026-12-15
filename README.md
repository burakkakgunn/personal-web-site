# Personal Website — Burak Akgün

A responsive personal portfolio and resume website built with **React**, **Material UI**, and **Create React App**, dynamically populated via JSON configuration and deployed to GitHub Pages at [burakakgun.net](https://www.burakakgun.net).

## Features

- **Dynamic Content via JSON**: Profile info, bio, contact details, social links, education, work experience, skills, and portfolio projects are loaded from [`public/resumeData.json`](public/resumeData.json).
- **Interactive Hero Header**: Full-screen landing section with a cobweb particle background (`particles-bg`), smooth-scrolling navigation bar, and LinkedIn call-to-action.
- **About & Downloadable CV**: Displays profile photo, biography, contact details, and a direct download button for the resume PDF (`src/assets/resume.pdf`).
- **Resume Section**: Showcases education history, work experience, and categorized technical skills with reveal animations (`react-awesome-reveal`).
- **Blog, Experiences & Works**: Filterable card grid (`All`, `Blog & Experiences`, `Projects`) built with Material UI (`@mui/material`) and an interactive reader modal.
- **Contact & Footer**: Contact form opening the user's default mail client via `mailto:`, address/email summary, quotes widget, social links, and back-to-top navigation.
- **Analytics**: Integrated Google Analytics 4 (`gtag.js`) pageview and custom event tracking.

## Tech Stack

- **Core**: React 18 (`react`, `react-dom`), Create React App (`react-scripts`)
- **UI & Styling**: Material UI (`@mui/material`, `@mui/icons-material`), Emotion, Styled Components, custom CSS (`public/css/`)
- **Animations & Media**: `particles-bg`, `react-awesome-reveal`, `react-multi-carousel`
- **Utilities & Legacy Plugins**: `jquery` (data loading & theme scripts in `public/js/`), Google Analytics 4 (`gtag.js`)
- **Deployment**: `gh-pages`

## Project Structure

```text
personal-web-site/
├── public/
│   ├── css/                  # Theme stylesheets (default, layout, media-queries, fonts)
│   ├── images/               # Profile picture, icons, and portfolio assets
│   ├── js/                   # jQuery theme helper scripts
│   ├── index.html            # Main HTML template
│   ├── manifest.json         # Web app manifest
│   └── resumeData.json       # Portfolio, resume, and personal content data
├── src/
│   ├── assets/
│   │   └── resume.pdf        # Downloadable CV file
│   ├── components/
│   │   ├── Header.js         # Hero banner, navigation, and particle background
│   │   ├── About.js          # Bio, contact info, and resume download
│   │   ├── Resume.js         # Education, work experience, and skills
│   │   ├── Portfolio.js      # Filterable blog, experiences & projects grid with reader modal
│   │   ├── Card.js           # Material UI blog/project card component
│   │   ├── Contact.js        # Contact form, address widget, and quotes
│   │   ├── Footer.js         # Social links, copyright, and scroll-to-top
│   │   └── Testimonials.js   # Optional testimonials section component
│   ├── App.js                # Root component & resumeData.json loader
│   └── index.js              # React 18 entry point
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js** and **npm**

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/burakkakgunn/personal-web-site.git
   cd personal-web-site
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   The application will run locally at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Starts the development server with hot reloading. |
| `npm test` | Launches the interactive test runner (`react-scripts test`). |
| `npm run build` | Builds the optimized production bundle into the `build/` directory. |
| `npm run deploy` | Builds the project (`predeploy`) and deploys `build/` to GitHub Pages via `gh-pages`. |

## Customization

- **Content**: Edit [`public/resumeData.json`](public/resumeData.json) to update personal information, bio, social links, education, work history, skills, and portfolio items.
- **Resume PDF**: Replace `src/assets/resume.pdf` with your updated CV.
- **Profile Photo**: Replace `public/images/profilepic.jpg` (or update `"main.image"` in `resumeData.json`).
- **Domain & Analytics**: Update `"homepage"` in [`package.json`](package.json) and the Google Analytics 4 Measurement ID in [`public/index.html`](public/index.html) if deploying to a different domain.

## Credits

- Design template based on [Styleshout](http://www.styleshout.com/) and inspired by [react-nice-resume](https://github.com/nordicgiant2/react-nice-resume).
