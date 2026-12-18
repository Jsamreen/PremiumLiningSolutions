# Premium Lining Solutions

Official website project for Premium Lining Solutions (PLS), a Melbourne-based company specialising in complete lining systems for residential and commercial construction.

The website showcases the company's services, system-based construction solutions, team and business contact information.

## Website

Development preview: https://premium-lining-solutions.vercel.app/

The production domain will be configured following client approval.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface and component architecture |
| Vite | Development server and production bundling |
| JavaScript (ES6+) | Application logic |
| CSS3 | Styling and responsive layouts |
| Motion | Animations and scroll-based interactions |
| React Router | Client-side navigation |
| ESLint | Static code analysis |
| Git and GitHub | Version control |
| Vercel | Hosting and deployment |

## Website Features

- Responsive layouts for desktop, tablet and mobile devices.
- Scroll-driven homepage animations.
- Visual presentation of complete lining systems.
- Dedicated service information.
- Company overview and team profiles.
- Contact and feedback interfaces.
- Instagram integration.
- Reduced-motion support for selected animations.
- WebP image assets.

## Project Structure

```text
3d-house-landing/
├── public/
│   ├── images/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── logos/
│   │   └── services/
│   └── pls-favicon.png
├── src/
│   ├── components/
│   │   └── layout/
│   ├── Pages/
│   │   ├── About/
│   │   ├── Contact/
│   │   ├── Feedback/
│   │   ├── Home/
│   │   └── Services/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version.
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Jsamreen/PremiumLiningSolutions.git
cd PremiumLiningSolutions/3d-house-landing
```

Install project dependencies:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies using the lockfile |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint checks |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build locally |
| `npm audit` | Check dependencies for known vulnerabilities |

## Application Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/contact` | Contact |
| `/feedback` | Feedback |

## Code Conventions

- Use PascalCase for React component filenames.
- Use kebab-case for image asset filenames.
- Use descriptive variable and function names.
- Keep shared layout components separate from page-specific components.
- Maintain consistent formatting and styling.
- Remove unused imports, components and dependencies.
- Preserve existing responsive behaviour when implementing changes.

## Environment Configuration

Any future external service integrations must use appropriate environment configuration.

Sensitive credentials, API keys and authentication tokens must never be committed to the repository or exposed in client-side application code.

Server-side integrations must store private credentials in a secure server-side environment.

## Quality Assurance

Before submitting changes for deployment:

1. Run ESLint.
2. Review dependency security.
3. Generate a successful production build.
4. Verify navigation and internal links.
5. Test desktop, tablet and mobile layouts.
6. Verify image loading and animations.
7. Test contact and feedback functionality.
8. Review accessibility and browser compatibility.
9. Obtain approval for client-facing changes.

## Deployment

The website uses Vercel for hosting.

Recommended deployment configuration:

| Setting | Value |
|---|---|
| Framework | Vite |
| Root directory | `3d-house-landing` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

Configure client-side routing so direct navigation to application routes is supported.

Production deployments must follow successful build verification, regression testing and client approval.

## Maintenance

- Review dependencies regularly for security updates.
- Validate business information and contact details.
- Optimise new image assets before uploading.
- Test changes across supported browsers and screen sizes.
- Maintain clear and descriptive Git commit messages.
- Retain a recoverable deployment history.
- Review external integrations periodically.

## Project Status

The website is currently undergoing pre-production quality assurance.

Outstanding production activities include final regression testing, accessibility and performance reviews, email integration and production domain configuration.

## Ownership

Premium Lining Solutions — website project.

Business content, branding and supplied media must be used in accordance with the relevant ownership and usage permissions.