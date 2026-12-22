# GLaDOS Frontend

React + Vite frontend for the GLaDOS Personal AI Opportunity Intelligence Platform.

## Tech Stack
- **React 18** — UI library
- **Vite** — Build tool and dev server
- **React Router** — Client-side routing
- **Lucide React** — Icons
- **Native Fetch** — API client (no axios dependency)

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm

### Installation
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Configure environment:
   ```powershell
   copy .env.example .env
   ```

### Running the Development Server
```powershell
npm run dev
```
The frontend will be available at http://127.0.0.1:5173

### Production Build
```powershell
npm run build
```
Output goes to the `dist/` directory.

### Preview Production Build
```powershell
npm run preview
```

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `http://127.0.0.1:8000` | Backend API base URL |

## Project Structure

```
src/
├── main.jsx              # Application entry point
├── App.jsx               # Router and top-level layout
├── index.css             # Global styles and design tokens
├── services/
│   └── api.js            # Centralized API service layer
├── components/
│   ├── index.js          # Component barrel exports
│   ├── layout/           # Shell components (Sidebar, TopNav)
│   ├── ui/               # Reusable UI primitives (Card, Button, Badge, etc.)
│   └── forms/            # Form components (ProfileForm)
└── pages/                # Route pages
    ├── dashboard/        # Dashboard
    ├── profile/          # Personal Knowledge Base management
    ├── opportunities/    # Opportunity listing
    ├── opportunity-detail/  # Single opportunity view
    ├── recommendations/  # Profile-based matching
    ├── skill-gaps/       # Skill gap analysis
    └── settings/         # Application settings
```

## Backend Integration

The frontend communicates with the FastAPI backend at `VITE_API_BASE_URL` (default: `http://127.0.0.1:8000`). All API calls go through the centralized service layer in `src/services/api.js`.

Endpoints used:
- Profiles: `GET/POST/PUT/DELETE /api/v1/profiles/`
- Education: `GET/POST/PUT/DELETE /api/v1/educations/`
- Skills: `GET/POST/PUT/DELETE /api/v1/skills/`
- Projects: `GET/POST/PUT/DELETE /api/v1/projects/`
- Experience: `GET/POST/PUT/DELETE /api/v1/experiences/`
- Achievements: `GET/POST/PUT/DELETE /api/v1/achievements/`
- Certifications: `GET/POST/PUT/DELETE /api/v1/certifications/`
- Preferences: `GET/POST/PUT/DELETE /api/v1/preferences/`
- Opportunities: `GET/POST/PUT/DELETE /api/v1/opportunities/`
- Search: `GET /api/v1/opportunities/search?q=`
- Matches: `GET /api/v1/opportunities/matches/{profile_id}`
- Single match: `GET /api/v1/opportunities/{id}/match/{profile_id}`
- Discovery: `POST /api/v1/opportunities/discover`
- Health: `GET /health`

## Pages

| Page | Path | Description |
|------|------|-------------|
| Dashboard | `/` | Overview with stats and recommendations |
| My Profile | `/profile` | Manage personal information and all PKB entities |
| Opportunities | `/opportunities` | Browse, search, filter, and paginate opportunities |
| Opportunity Detail | `/opportunities/:id` | Full opportunity details and match analysis |
| Recommended for Me | `/recommendations` | Profile-based opportunity matches |
| Skill Gaps | `/skill-gaps` | Missing skills analysis based on opportunities |
| Settings | `/settings` | Application configuration |

## Development Notes

- The app is a single-page application with no authentication (local-first design).
- All API errors are handled centrally with consistent error objects.
- Empty states and loading skeletons are used throughout.
- The design is dark-first with charcoal/navy backgrounds and refined accent colors.
- Responsive layouts work on desktop, tablet, and mobile.
