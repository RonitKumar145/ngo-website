# NGO Website — Frontend POC

A modern, responsive, and accessible frontend Proof of Concept (POC) for a generic non-governmental organization (NGO) and community-focused nonprofit website.

- **Status:** Frontend Proof of Concept — Complete
- **Backend:** Not implemented (Frontend-only POC)
- **Deployment:** Vercel-ready

---

## Overview

This repository demonstrates a production-grade frontend architecture for a community-oriented nonprofit website. The project is designed to showcase modern web standards, editorial layout aesthetics, modular React component architecture, and responsive user interaction flows.

Key objectives of this POC:
- **Demonstrate Scalable Frontend Architecture:** Built on Next.js App Router with TypeScript type safety and Tailwind CSS styling.
- **Establish Reusable UI Components:** Modular component layout separating structural elements, UI cards, modals, and context providers.
- **Demonstrate Responsive Design:** Seamless layout adaptations from mobile viewports (375px) to ultra-wide desktop displays (1440px+).
- **Enforce Accessible Interactions:** Keyboard-navigable modals, semantic HTML5 structure, ARIA state attributes, and contrast-compliant color balance.
- **Provide a Foundation for Future Backend Integration:** Clean separation of presentation logic and static data arrays (`data/projects.ts`, `data/events.ts`), allowing easy replacement with database or CMS API feeds.
- **Graceful Prototype Handling:** Unimplemented backend features gracefully display interactive notice dialogs rather than failing silently or triggering 404 errors.

---

## Features

### Home (`/`)
- **Hero Section:** High-impact editorial headline, mission statement, primary CTA buttons ("Explore Our Work", "Volunteer With Us"), and documentary-style photography.
- **3 Key Pillars:** Highlighting "People First", "Meaningful Action", and "Long-term Impact".
- **Active Community Projects:** Asymmetric featured initiative cards displaying active community projects.
- **Volunteer CTA Banner:** Visual call-to-action with a blurred background image overlay and sharp foreground action elements.
- **Unified Contact + Footer Section:** Integrated bottom block combining contact information grid and site navigation.

### About (`/about`)
- **Organization Overview:** Introduction to the organization's purpose and ground-level philosophy.
- **Purpose Statement:** Detailed breakdown of mission goals and community enablement strategies.
- **Core Values:** Structured cards highlighting Community Ownership, Transparency, and Inclusivity.
- **3-Step Methodology:** Visual process flow detailing "Identify & Listen", "Mobilize & Act", and "Sustain & Handover".
- **Community Leadership:** Grid representation of organizing committees, field coordinators, education mentors, and volunteer networks.

### Projects (`/projects`)
- **Category Filter:** Interactive category filtering ("All", "Education", "Community", "Health", "Skills").
- **Featured Project:** High-visibility featured project showcase with tags, detailed description, and modal detail triggers.
- **Project Grid:** Responsive grid layout of active community initiatives with prototype indicator tags.

### Events (`/events`)
- **Open Opportunities:** Overview of community workshops, awareness drives, and local gatherings.
- **Featured Activity:** Detailed spotlight on upcoming activities with date, location, and registration options.
- **Gatherings Schedule:** Timeline list of upcoming community events (`EventItem`) with category badges and detail handlers.

### Volunteer (`/volunteer`)
- **Standalone Volunteer Page:** Overview of contribution pathways ("Give Your Time", "Share Your Skills", "Bring an Idea") and embedded volunteer registration form.
- **Global Volunteer Modal:** Independent pop-up form triggered from any page CTA button without altering URL routes.
- **Frontend Form Validation:**
  - Required field checking (Full Name, Email Address, Area of Interest, Privacy Consent)
  - Email format regex validation
  - Local state reset on valid submission
- **Notice View Transition:** Valid submission immediately transitions to a prototype notice view clarifying local validation and future backend online registration.

### Contact (`#contact`)
- **In-Page Anchor Section:** Contact functionality is built as an in-page section (`#contact`) integrated directly into the unified bottom Contact + Footer block.
- **Location, Email, & Phone Grid:** Clean 3-column contact grid with purpose-based category cards (General Questions, Volunteering, Partnerships).
- **Note:** Intentionally has **no dedicated `/contact` route** to maintain unified bottom architecture.

### Navigation (`Navbar`)
- **Sticky Deep Navy Navigation Bar:** Styled with a `#071F2A` navy background and gold/white typography.
- **Desktop Dropdown Menus:** Hover-activated dropdown submenus for About, Projects, and Events routes.
- **Mobile Accordion Drawer:** Slide-out drawer with expandable mobile submenus for touch devices.
- **Active Navigation State:** Gold Yellow (`#F2C230`) active indicator text and bottom underline matching the current route.
- **Volunteer Heart Toggle:** Persistent heart icon in the primary CTA button that fills when the volunteer modal is open.

### Footer (`Footer`)
- **Unified Bottom Architecture:** Forms a seamless single visual block with the `#contact` section.
- **Proportional Link Columns:** Proportional 3/3/6 grid split for Explore links, Get Involved links, and Newsletter signup.
- **Social Media Prototype Tooltips:** Tooltip-enabled social media buttons (Instagram, Facebook, X, LinkedIn, YouTube) triggering feature notice dialogs.
- **Newsletter Subscription:** Local email validation triggering a prototype subscription notice.
- **Scroll-to-Top:** Smooth scrolling button returning users to the top of the page.

---

## Prototype Handling

This repository is a **frontend Proof of Concept (POC)** and does not currently connect to a live backend database or CMS.

Unimplemented backend operations include:
- Server-side volunteer registration database storage
- Real email delivery / newsletter subscriber database
- Real-time event booking and seat reservation
- CMS-backed project and event management
- User authentication and administrative dashboard

To maintain a realistic user experience without misleading visitors:
1. **No Fake Success Claims:** The application never displays fake "Registration successful" or "Database updated" messages.
2. **Graceful Notice Dialogs:** Submitting forms or clicking unbacked detail links triggers a `FeatureNoticeModal` or modal notice view explaining that the action was validated locally and will be connected in a future update.
3. **No Broken Links or 404s:** All interaction points are handled gracefully within the page DOM.

---

## Technology Stack

The project uses the following core dependencies (verified from `package.json`):

| Technology | Version | Description |
| :--- | :--- | :--- |
| **Next.js** | `15.5.21` | App Router framework with server & client components |
| **React** | `^19.0.0` | Core UI library (`react` & `react-dom` `19.2.8`) |
| **TypeScript** | `^5.5.3` | Type definitions and compiler configuration |
| **Tailwind CSS** | `^3.4.4` | Utility-first CSS framework with custom design tokens |
| **PostCSS** | `^8.4.39` | CSS processing pipeline |
| **ESLint** | `^8.57.0` | Code linting (`eslint-config-next`) |
| **Google Fonts** | `next/font` | `Source_Serif_4` (Headings) & `Public_Sans` (Body) |
| **Material Symbols** | `Google CDN` | Outlined icon set for UI indicators |

---

## Architecture

```text
  app/layout.tsx  (Root Layout + Fonts + Global CSS)
       │
       └── VolunteerProvider  (Global Modal & Heart Toggle State)
            ├── Navbar        (Sticky Deep Navy Nav + Hover Dropdowns + Mobile Accordions)
            ├── {Page Route}  (app/page.tsx, app/about/page.tsx, etc.)
            └── Footer        (Unified Contact + Footer Block + Feature Notice Modal)
```

- **Separation of Presentation & Data:** UI components consume static data arrays (`projectsData`, `eventsData`) imported from `data/`. Replacing mock data with live API endpoints requires modifying only data fetch definitions without restructuring component layouts.
- **Global Context State:** `VolunteerContext` provides application-wide access to modal controls (`openModal()`, `closeModal()`) and active volunteer state (`isVolunteerSelected`).
- **DOM Sibling Isolation:** Modals render using React Portals into `document.body` with backdrop layers (`Sibling 1`) strictly separated from modal card content (`Sibling 2`).

---

## Project Structure

```text
ngo-website-poc/
├── app/
│   ├── about/
│   │   └── page.tsx              # About page (/about)
│   ├── events/
│   │   └── page.tsx              # Events schedule page (/events)
│   ├── projects/
│   │   └── page.tsx              # Projects directory page (/projects)
│   ├── volunteer/
│   │   └── page.tsx              # Dedicated volunteer page (/volunteer)
│   ├── globals.css               # Global CSS styles & fallback variables
│   ├── layout.tsx                # Root layout, Google fonts, Provider wrapper
│   └── page.tsx                  # Home page (/)
├── components/
│   ├── context/
│   │   └── VolunteerContext.tsx  # React Context for modal & heart state
│   ├── layout/
│   │   ├── Footer.tsx            # Bottom footer with newsletter & social links
│   │   └── Navbar.tsx            # Sticky navigation bar & mobile drawer
│   └── ui/
│       ├── ContactSection.tsx    # In-page #contact section grid
│       ├── EventItem.tsx         # Event schedule list item component
│       ├── FeatureNoticeModal.tsx# Reusable prototype notice modal dialog
│       ├── ProjectCard.tsx       # Feature project card component
│       ├── PrototypeNotice.tsx   # Badge/banner/inline prototype indicators
│       ├── SectionHeading.tsx    # Standardized section title with accent bar
│       ├── VolunteerCTA.tsx      # High-contrast CTA section with blurred background
│       └── VolunteerModal.tsx    # Portal-rendered volunteer registration modal
├── data/
│   ├── events.ts                 # Static event schedule data
│   └── projects.ts               # Static community project data
├── .gitignore                    # Git ignore rules (builds, node_modules)
├── next-env.d.ts                 # Next.js TypeScript declarations
├── next.config.mjs               # Remote image domain configuration
├── package-lock.json             # Locked dependency versions
├── package.json                  # NPM project metadata & scripts
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind color system & typography tokens
└── tsconfig.json                 # TypeScript compiler configuration
```

---

## Component Architecture

| Component | Path | Responsibility |
| :--- | :--- | :--- |
| **`Navbar`** | `components/layout/Navbar.tsx` | Header bar with desktop dropdowns, mobile drawer, active page detection, and CTA button. |
| **`Footer`** | `components/layout/Footer.tsx` | Unified bottom footer containing `ContactSection`, social media tooltips, explore links, and newsletter form. |
| **`ContactSection`** | `components/ui/ContactSection.tsx` | 3-column contact grid and category cards attached to in-page `#contact` anchor. |
| **`VolunteerModal`** | `components/ui/VolunteerModal.tsx` | Portal modal containing volunteer registration form, validation, DOM sibling isolation, and notice view. |
| **`VolunteerCTA`** | `components/ui/VolunteerCTA.tsx` | Visual CTA banner featuring a blurred background image (`blur-[8px]`) and crisp foreground CTA text. |
| **`FeatureNoticeModal`** | `components/ui/FeatureNoticeModal.tsx` | Reusable modal dialog for displaying graceful prototype notices on unbacked features. |
| **`PrototypeNotice`** | `components/ui/PrototypeNotice.tsx` | Modular badge, banner, and inline indicator tags for marking demo content. |
| **`ProjectCard`** | `components/ui/ProjectCard.tsx` | Alternating asymmetric project card component for initiative listings. |
| **`EventItem`** | `components/ui/EventItem.tsx` | List item component for displaying event date, category, title, and details modal trigger. |
| **`SectionHeading`** | `components/ui/SectionHeading.tsx` | Reusable section title component with eyebrow label, title, body, and gold accent underline. |
| **`VolunteerContext`** | `components/context/VolunteerContext.tsx` | Global React context state provider managing modal open state, route change resets, and heart toggle. |

---

## State & Interaction Architecture

### Volunteer Modal Interaction Flow

```text
User clicks "Volunteer With Us" (Navbar, Hero, CTA, or Footer)
                   │
                   ▼
       VolunteerContext.openModal()
                   │
                   ▼
  1. Sets isModalOpen = true & isVolunteerSelected = true
  2. Fills navbar heart icon with active Crimson Red state
  3. Disables body background scrolling (overflow: hidden)
  4. Renders VolunteerModal via React Portal to document.body
                   │
                   ▼
  User interacts with form fields (Full Name, Email, Interest, Consent)
  * DOM Sibling Isolation ensures clicks inside form card NEVER close modal
                   │
                   ▼
  User submits form → handleSubmit(e)
                   │
                   ▼
        Frontend Local Validation
        ├── Required field validation
        └── Email regex validation
                   │
         ┌─────────┴─────────┐
       Invalid             Valid
         │                   │
  Shows error inline   1. Clears form input state
                       2. Switches view to showNotice = true
                       3. Displays prototype registration notice
                   │
                   ▼
  User clicks "Got it", "X", backdrop, or presses Escape
                   │
                   ▼
        VolunteerContext.closeModal()
  * Closes modal, resets heart icon, restores body scrolling
```

---

## Design System

Configured via `tailwind.config.ts` and `app/globals.css`:

### Color Palette

| Token Name | Hex Code | Usage |
| :--- | :--- | :--- |
| **`background`** | `#FFFFFF` | Dominant page canvas and card background |
| **`on-background`** | `#111111` | Primary text headings and strong titles |
| **`on-surface-variant`** | `#333333` | Body paragraphs and descriptive text |
| **`primary`** | `#B1123A` | Crimson Red primary CTAs, active links, category accents |
| **`primary-dark`** | `#8F1231` | Dark Red hover states and pressed button states |
| **`accent`** | `#F2C230` | Gold Yellow underlines, highlights, badges, and icon accents |
| **`accent-dark`** | `#C99A00` | Dark Gold text contrast for yellow badges |
| **`navy`** | `#071F2A` | Deep Navy structural sections, Navbar, and Footer background |
| **`navy-light`** | `#0B2D3A` | Secondary navy surfaces and hover states |
| **`divider`** | `#ECECEC` | Card outlines, borders, and horizontal separators |
| **`surface-container`**| `#F7F7F5` | Alternate light surface background for section contrast |

### Typography
- **Headings (`font-serif`):** `Source_Serif_4` ($32\text{px}$ to $48\text{px}$, line-height $1.2$)
- **Body & Navigation (`font-sans`):** `Public_Sans` ($15\text{px}$ to $18\text{px}$, line-height $1.6$)
- **Labels (`font-label-caps`):** `Public_Sans` ($12\text{px}$, letter-spacing $0.1\text{em}$, uppercase)

---

## Responsive Design

Adapted across standard breakpoints:
- **Mobile (`375px` - `640px`):** Single-column layout stack, sticky Navbar with mobile burger menu toggle, expandable mobile drawer accordions, touch-friendly CTA buttons ($44\text{px}+$ height).
- **Tablet (`768px` - `1024px`):** 2-column project grids, responsive image heights, side-by-side hero text and media blocks.
- **Desktop (`1024px` - `1440px+`):** Full multi-column grids, desktop hover dropdown menus, side-by-side unified Contact + Footer split, constrained max container width ($1200\text{px}$).

---

## Accessibility

- **Semantic HTML5:** Built using `<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, and `<article>` tags.
- **Form Controls:** Form inputs use `<label>` tags with matching `htmlFor` IDs, placeholder hints, and inline error messages.
- **ARIA Attributes:** Interactive elements feature `aria-label`, `aria-expanded` (mobile menu), and `aria-pressed` (volunteer heart toggle).
- **Keyboard Navigation:** Escape key listener closes open modals and prototype notice dialogs.
- **Hydration Safety:** `suppressHydrationWarning` applied to `<html>` and `<body>` in `app/layout.tsx` to handle browser extension DOM attribute modifications without console errors.

---

## Local Development

### Prerequisites
- **Node.js:** `v18.17.0` or higher
- **Package Manager:** `npm` (`v9.0.0` or higher)

### Setup & Execution

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/ngo-website.git
   cd ngo-website-poc
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Start production server locally:**
   ```bash
   npm start
   ```

---

## Deployment Readiness

This application is **100% Vercel-Ready**.

- **Framework Detection:** Next.js (automatic)
- **Build Command:** `npm run build` (`next build`)
- **Output Directory:** `.next`
- **Environment Variables:** None required for frontend POC
- **Configured Remote Domains:** `images.unsplash.com`, `lh3.googleusercontent.com` (configured in `next.config.mjs`)

---

## License

Distributed as an open-source Frontend Proof of Concept under the [MIT License](LICENSE).
