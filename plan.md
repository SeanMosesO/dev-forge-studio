# Implementation Plan - SeanMOTech Training App

SeanMOTech is a digital training platform for software development, covering beginner to advanced levels. This plan focuses on creating a professional, educational landing page and course directory.

## Scope Summary
- **Landing Page**: Hero section, value proposition, and SeanMOTech branding.
- **Course Catalog**: Categorized courses (Beginner, Intermediate, Advanced).
- **Course Details**: Brief descriptions, curriculum highlights, and "Enroll" calls to action.
- **Tech Stack Features**: Modern UI using shadcn/ui, responsive design, and dark/light mode support.

## Non-Goals
- Backend integration or real user authentication (frontend-only).
- Actual video streaming or course content delivery (placeholder/UI only).
- Payment processing (simulated checkout/lead form).

## Assumptions & Open Questions
- **Assumption**: Use `localStorage` for any simulated "saved courses" or progress.
- **Question**: Are there specific languages (e.g., Python, JS, Cloud) SeanMOTech focuses on? (Will assume a general full-stack curriculum).

## Affected Areas
- `src/App.tsx`: Main routing and layout.
- `src/components/`: New components for Course Cards, Hero, and Navigation.
- `src/pages/`: Home, Course Catalog, and Course Details views.

## Ordered Phases

### Phase 1: Foundation & Layout
- Set up a robust Navigation bar with "SeanMOTech" branding.
- Create a Footer with social links and contact info.
- Deliverable: App layout with navigation.
- **Owner**: `frontend_engineer`

### Phase 2: Landing Page (Home)
- Implement Hero section with a "Start Learning" CTA.
- Add "Why SeanMOTech?" section (Innovation, Beginner to Advanced).
- Add Testimonials or "Success Stories" section.
- Deliverable: Engaging homepage.
- **Owner**: `frontend_engineer`

### Phase 3: Course Catalog & Filtering
- Create a mock data file for courses (Level: Beginner/Intermediate/Advanced).
- Build a catalog page with filtering by level or technology.
- Implement responsive Course Cards using `src/components/ui/card.tsx`.
- Deliverable: Searchable/filterable course list.
- **Owner**: `frontend_engineer`

### Phase 4: Course Detail View
- Create a dynamic page showing course curriculum, duration, and instructor info.
- Add an "Enroll Now" dialog using `src/components/ui/dialog.tsx`.
- Deliverable: Detailed course information pages.
- **Owner**: `frontend_engineer`

### Phase 5: Polishing & Refinement
- Adjust spacing, typography, and colors to match a "Tech Training" aesthetic (blues, dark grays, vibrant accents).
- Ensure mobile responsiveness across all sections.
- Deliverable: Production-ready frontend.
- **Owner**: `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core application structure, home page, and course catalog.
2. quick_fix_engineer — Final styling polish and responsiveness check.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Create the entire SeanMOTech UI. Use shadcn components already present in `src/components/ui`.
- **Files:** `src/App.tsx`, `src/components/*`, `src/pages/*`.
- **Depends on:** none
- **Acceptance criteria:** Navigation works, courses are filterable by level, and the "Enroll" dialog opens correctly.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** Review the UI for any alignment issues, ensure the "SeanMOTech" branding is consistent, and fix any mobile layout quirks.
- **Files:** `src/index.css`, `src/App.tsx`, any specific component files.
- **Depends on:** frontend_engineer
- **Acceptance criteria:** UI is visually polished and works perfectly on mobile breakpoints.
