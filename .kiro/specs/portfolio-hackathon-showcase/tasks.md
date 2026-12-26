# Implementation Plan: Portfolio Hackathon Showcase

## Overview

Build a dedicated hackathon trophy case section, migrate Zeno from Projects, update navigation, and revamp portfolio content across Hero, About, Projects, MetricsCounter, Recommendations, Contact, and Footer sections. All components use React + TypeScript + Framer Motion with the existing dark theme.

## Tasks

- [x] 1. Create HackathonProjects section with TrophyCard and WinnerBadge
  - [x] 1.1 Create `src/components/HackathonProjects.tsx` with the HackathonProject data model, hackathon project data array (Lofty Morning Handoff, HackForge, PlanAI, Zeno), section header with Trophy icon and "Hackathon Wins" title, and 2-column responsive grid layout
    - Define the `HackathonProject` interface with all required fields (id, title, subtitle, hackathonName, award, period, problemSolved, description, techStack, liveDemo?, github?, personalLearnings, teamInfo?, image)
    - Implement the `WinnerBadge` sub-component with gold/amber pill styling and trophy icon
    - Implement the `TrophyCard` sub-component with gold/amber left border, hover elevation (y: -8px) and glow, tech stack tags, demo/github links with `target="_blank" rel="noopener noreferrer"`, and image via `ImageWithFallback`
    - Implement accordion expand/collapse for personalLearnings and teamInfo (only one card expanded at a time)
    - Add ARIA attributes on expand/collapse controls (aria-expanded, keyboard Enter/Space support)
    - Implement staggered entrance animations with `getStaggerDelay(index)` capped at 0.6s, viewport `once: true`
    - Add invisible anchor `<div id="project-zeno" />` near the Zeno card for bookmark preservation
    - Section must have `id="hackathons"` for scroll targeting
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 2.5, 3.1, 3.2, 3.3, 3.4, 3.5, 5.2, 5.4, 6.1, 6.2, 7.1, 7.2, 7.3, 8.1, 8.2, 10.1, 10.2, 10.3, 11.1_

  - [x] 1.2 Write property tests for HackathonProjects
    - **Property 1: TrophyCard renders all required project fields**
    - **Property 2: External links include security attributes**
    - **Property 3: Expanded card displays personal learnings and team info**
    - **Property 4: Accordion exclusivity**
    - **Property 5: Expand/collapse control accessibility**
    - **Property 6: Animation stagger delay is bounded**
    - **Property 7: Hackathon project data integrity**
    - **Property 8: Image load failure fallback**
    - **Validates: Requirements 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5, 7.1, 7.2, 8.1, 8.2, 10.1, 10.2, 11.1**


- [x] 2. Migrate Zeno from Projects and rewrite project summaries
  - [x] 2.1 Modify `src/components/Projects.tsx` to remove Zeno from the projects array, rewrite all 8 remaining project summaries with personality-rich first-person copy, and add "read more" truncation at 120 characters with inline expand/collapse on click
    - Remove the Zeno entry (index 1) from the `projects` array — array should have 8 entries after removal
    - Replace each project's `summary` with the personality-rich rewrite from the design document
    - Implement truncation: if summary > 120 chars, display first 120 chars + "..." with a clickable toggle to expand/collapse inline
    - _Requirements: 5.1, 5.3, 14.1, 14.2, 14.3, 14.4_

  - [x] 2.2 Write property tests for project summary truncation
    - **Property 9: Project summary truncation correctness**
    - **Property 10: Project summary expand/collapse round-trip**
    - **Validates: Requirements 14.2, 14.3, 14.4**

- [x] 3. Update Navigation to replace SKILLS with HACKATHONS
  - [x] 3.1 Modify `src/components/Navigation.tsx` to replace the "SKILLS" nav item with "HACKATHONS" linking to id "hackathons", update the scroll handler sections array to include "hackathons" instead of "skills", and keep exactly 5 nav items: ABOUT, EXPERIENCE, HACKATHONS, PROJECTS, CONTACT
    - Update `navItems` array: replace `{ label: "SKILLS", id: "skills" }` with `{ label: "HACKATHONS", id: "hackathons" }` positioned between EXPERIENCE and PROJECTS
    - Update the `sections` array in the scroll handler from `"skills"` to `"hackathons"`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 4. Integrate HackathonProjects into App.tsx
  - [x] 4.1 Modify `src/App.tsx` to lazy-load and render HackathonProjects between Experience and Projects with Suspense and SectionSkeleton fallback
    - Add `const HackathonProjects = lazy(() => import("./components/HackathonProjects").then(module => ({ default: module.HackathonProjects })));`
    - Insert `<Suspense fallback={<SectionSkeleton />}><HackathonProjects /></Suspense>` between the Experience and Projects Suspense blocks
    - _Requirements: 1.1, 9.1, 9.2, 9.3_

- [x] 5. Checkpoint - Verify hackathon section renders correctly
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Revamp Hero section
  - [x] 6.1 Modify `src/components/Hero.tsx` to rewrite the bio paragraph with first-person conversational tone, rename the CTA button from "View Projects" to "See What I've Built", and retarget the CTA to scroll to "hackathons" instead of "projects"
    - Replace bio text with: "I build backend systems and ML pipelines that handle millions of records without breaking a sweat. Published in IEEE, currently at ASU for my Master's, and I've spent the last 4 years migrating enterprise systems, training models, and winning hackathons."
    - Change CTA label from "View Projects" to "See What I've Built"
    - Change `scrollToSection("projects")` to `scrollToSection("hackathons")`
    - _Requirements: 12.1, 12.2, 12.3_

- [x] 7. Revamp About section
  - [x] 7.1 Modify `src/components/About.tsx` to rewrite all 3 paragraphs with first-person conversational tone while preserving the flip card metrics unchanged
    - Replace paragraph 1 with: "I'm a backend engineer who got pulled into ML and never looked back. Right now I'm at Arizona State doing my Master's in Software Engineering, but before that I spent 4 years at Cognizant migrating systems that were older than some of my teammates."
    - Replace paragraph 2 with: "My sweet spot is the messy middle — where the data pipeline meets the microservice meets the model that needs to actually work in production. I've moved 8 million records without dropping a single one, sped up queries by 30%, and published a paper on catching deepfakes."
    - Replace paragraph 3 with: "When I'm not debugging production issues or fine-tuning models, I'm probably at a hackathon building something ridiculous in 36 hours."
    - Do NOT modify the metrics flip cards or their data
    - _Requirements: 13.1, 13.2_

- [x] 8. Update MetricsCounter, Recommendations, Contact, and Footer
  - [x] 8.1 Modify `src/components/MetricsCounter.tsx` to add a "Hackathon Wins" metric with value 4 and a Trophy icon from lucide-react
    - Add a new metric entry: `{ icon: Trophy, label: "Hackathon Wins", value: 4, suffix: "", color: "#5eead4", details: "Won 4 hackathons including GlobeHack S1, WiCS ASU, Kiro Spark Challenge, and AI Principled Spark Challenge." }`
    - Import `Trophy` from lucide-react
    - Adjust grid layout if needed (grid-cols-2 lg:grid-cols-5 or keep lg:grid-cols-4 with 5 items wrapping)
    - _Requirements: 15.1, 15.2_

  - [x] 8.2 Modify `src/components/Recommendations.tsx` to add a subtitle "4 recommendations from LinkedIn" below the section header
    - Add a `<p>` element with text "4 recommendations from LinkedIn" styled consistently with the existing subtitle
    - _Requirements: 16.1_

  - [x] 8.3 Modify `src/components/Contact.tsx` to update the copyright year from 2025 to 2026
    - Change `&copy; 2025` to `&copy; 2026`
    - _Requirements: 17.1_

  - [x] 8.4 Modify `src/components/Footer.tsx` to add "4× Hackathon Winner" text alongside the existing tech stack line
    - Update text from "Built with React, Tailwind CSS & Motion" to "Built with React, Tailwind CSS & Motion · 4× Hackathon Winner"
    - _Requirements: 18.1_

- [x] 9. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- The design uses TypeScript/React throughout — no language selection needed
- All components follow existing patterns: Framer Motion (`motion/react`), lucide-react icons, Space Grotesk headings, dark theme (#0a0e17 bg, #5eead4 teal, #eae5ec text)
