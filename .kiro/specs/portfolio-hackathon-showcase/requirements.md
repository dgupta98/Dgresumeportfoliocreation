# Requirements Document

## Introduction

This document defines the requirements for the Portfolio Hackathon Showcase and Broader Portfolio Revamp feature. The feature introduces a dedicated "Hackathon Wins" section positioned between Experience and Projects, showcasing four hackathon-winning projects (Lofty Morning Handoff, HackForge, PlanAI, and Zeno) with elevated visual treatment including trophy iconography, gold/amber accents, winner badges, and expandable card details. The Zeno project is migrated from the general Projects section into this new hackathon showcase.

Beyond the hackathon section, the feature overhauls the portfolio's voice and content across multiple sections — replacing generic AI-sounding copy with authentic, personality-rich storytelling. Changes include a Hero bio rewrite and CTA rename, About section paragraph rewrites, Projects section content rewrites with "read more" truncation, a MetricsCounter hackathon wins stat, a Recommendations count indicator, a Contact copyright year update, a Footer hackathon winner line, and navigation consolidation replacing the "SKILLS" nav link with "HACKATHONS".

## Glossary

- **Portfolio**: The single-page portfolio web application built with React and TypeScript
- **HackathonProjects_Section**: The new top-level section component rendering the hackathon trophy case, identified by `id="hackathons"`
- **TrophyCard**: An individual hackathon project card component with gold/amber accent border, winner badge, and expandable details
- **WinnerBadge**: A pill-shaped badge component displaying the hackathon award or placement
- **Navigation**: The portfolio's navigation bar component containing links to all page sections
- **Projects_Section**: The existing general projects carousel section, from which Zeno is removed
- **HackathonProject_Data**: The data model representing a single hackathon project entry with fields including id, title, subtitle, hackathonName, award, techStack, liveDemo, and personalLearnings
- **Accordion_Behavior**: An interaction pattern where expanding one card automatically collapses any previously expanded card
- **Stagger_Animation**: A Framer Motion animation pattern where cards animate into view sequentially with incremental delays
- **Hero_Section**: The top-of-page hero component containing the bio paragraph and primary CTA button
- **About_Section**: The about section component containing three descriptive paragraphs about the developer
- **MetricsCounter**: The component displaying key portfolio statistics (years of experience, projects, etc.)
- **Recommendations_Section**: The section displaying LinkedIn recommendations in a marquee pattern
- **Contact_Section**: The contact section containing the contact form and copyright notice
- **Footer**: The footer component displaying tech stack info and supplementary text
- **Read_More_Truncation**: A UI pattern that truncates text at 120 characters with "..." and expands inline on click

## Requirements

### Requirement 1: Hackathon Section Placement and Structure

**User Story:** As a portfolio visitor, I want to see a dedicated hackathon wins section between Experience and Projects, so that I can immediately recognize the developer's competitive achievements.

#### Acceptance Criteria

1. THE HackathonProjects_Section SHALL render between the Experience section and the Projects_Section in the page DOM order
2. THE HackathonProjects_Section SHALL have the HTML id attribute set to "hackathons" for scroll targeting
3. THE HackathonProjects_Section SHALL display a section header containing a trophy icon and the title "Hackathon Wins"
4. THE HackathonProjects_Section SHALL render exactly 4 TrophyCard components corresponding to the 4 hackathon projects (Lofty Morning Handoff, HackForge, PlanAI, Zeno)

### Requirement 2: TrophyCard Display

**User Story:** As a portfolio visitor, I want each hackathon project displayed as a visually distinct trophy card, so that I can see the project details and award information at a glance.

#### Acceptance Criteria

1. WHEN a TrophyCard renders, THE TrophyCard SHALL display the project title, subtitle, problem statement, description, and tech stack tags
2. WHEN a TrophyCard renders, THE TrophyCard SHALL display a WinnerBadge containing the project award text
3. WHEN a HackathonProject_Data entry has a liveDemo URL, THE TrophyCard SHALL render a clickable demo link that opens in a new tab
4. THE TrophyCard SHALL apply a gold/amber accent left border and card styling consistent with the trophy case visual design
5. WHEN a user hovers over a TrophyCard, THE TrophyCard SHALL elevate the card by 8 pixels on the y-axis and intensify the gold glow effect

### Requirement 3: Card Expand/Collapse Behavior

**User Story:** As a portfolio visitor, I want to expand a hackathon card to read personal learnings and team info, so that I can learn more about the developer's experience without cluttering the initial view.

#### Acceptance Criteria

1. WHEN a user activates the expand control on a TrophyCard, THE HackathonProjects_Section SHALL display the personalLearnings and teamInfo content for that card
2. WHEN a user expands a TrophyCard while another TrophyCard is already expanded, THE HackathonProjects_Section SHALL collapse the previously expanded card (Accordion_Behavior)
3. WHEN a user activates the expand control on an already expanded TrophyCard, THE HackathonProjects_Section SHALL collapse that card
4. WHEN a user presses Enter or Space on a focused expand control, THE TrophyCard SHALL toggle the expanded state of that card
5. THE TrophyCard expand/collapse control SHALL have appropriate ARIA attributes for accessibility

### Requirement 4: Navigation Integration

**User Story:** As a portfolio visitor, I want a "HACKATHONS" link in the navigation bar replacing the "SKILLS" link, so that I can quickly jump to the hackathon wins section without the nav becoming crowded.

#### Acceptance Criteria

1. THE Navigation SHALL include a "HACKATHONS" link positioned between the "EXPERIENCE" and "PROJECTS" links
2. THE Navigation SHALL NOT include a "SKILLS" link (replaced by "HACKATHONS" to keep the nav at 5 items)
3. WHEN a user clicks the "HACKATHONS" navigation link, THE Navigation SHALL smooth-scroll the page to the element with id "hackathons"
4. WHILE the HackathonProjects_Section is in the viewport, THE Navigation SHALL highlight the "HACKATHONS" link as the active section
5. THE Navigation SHALL contain exactly 5 navigation items: ABOUT, EXPERIENCE, HACKATHONS, PROJECTS, CONTACT

### Requirement 5: Zeno Project Migration

**User Story:** As a portfolio maintainer, I want Zeno moved from the general Projects section to the hackathon showcase with anchor preservation, so that all hackathon wins are consolidated in one place without breaking existing bookmarks.

#### Acceptance Criteria

1. THE Projects_Section SHALL NOT contain the Zeno project entry
2. THE HackathonProjects_Section SHALL contain a Zeno entry with all original data fields preserved and enriched with hackathon-specific fields (award, personalLearnings, teamInfo)
3. THE Portfolio SHALL display the Zeno project in exactly one section (HackathonProjects_Section only)
4. THE HackathonProjects_Section SHALL include an invisible anchor element with id "project-zeno" near the Zeno TrophyCard to preserve existing bookmarks and shared links

### Requirement 6: Responsive Layout

**User Story:** As a portfolio visitor on any device, I want the hackathon section to adapt to my screen size, so that I can comfortably browse projects on both desktop and mobile.

#### Acceptance Criteria

1. WHILE the viewport width is 768 pixels or greater, THE HackathonProjects_Section SHALL render TrophyCards in a 2-column grid layout
2. WHILE the viewport width is less than 768 pixels, THE HackathonProjects_Section SHALL render TrophyCards in a single-column layout

### Requirement 7: Animations

**User Story:** As a portfolio visitor, I want smooth staggered entrance animations on the hackathon cards, so that the section feels polished and engaging as I scroll.

#### Acceptance Criteria

1. WHEN the HackathonProjects_Section enters the viewport, THE Stagger_Animation SHALL animate each TrophyCard into view sequentially with incremental delays based on card index
2. THE Stagger_Animation SHALL cap the maximum delay at 0.6 seconds regardless of card index
3. THE Stagger_Animation SHALL trigger only once per page load (viewport intersection with once: true)

### Requirement 8: External Link Security

**User Story:** As a portfolio visitor, I want external demo links to open safely, so that my browsing session is not compromised by external sites.

#### Acceptance Criteria

1. WHEN a TrophyCard renders a live demo link, THE TrophyCard SHALL set the link target to "_blank" and include rel="noopener noreferrer"
2. WHEN a TrophyCard renders a GitHub link, THE TrophyCard SHALL set the link target to "_blank" and include rel="noopener noreferrer"

### Requirement 9: Lazy Loading

**User Story:** As a portfolio visitor, I want the hackathon section to load on demand, so that the initial page load remains fast.

#### Acceptance Criteria

1. THE Portfolio SHALL load the HackathonProjects_Section using React.lazy with Suspense
2. WHILE the HackathonProjects_Section chunk is loading, THE Portfolio SHALL display a skeleton fallback placeholder
3. IF the HackathonProjects_Section chunk fails to load, THEN THE Portfolio SHALL catch the error via the existing ErrorBoundary component

### Requirement 10: Hackathon Project Data Integrity

**User Story:** As a portfolio maintainer, I want each hackathon project entry to have complete and valid data, so that all cards render correctly without missing information.

#### Acceptance Criteria

1. THE HackathonProject_Data SHALL require a unique id, non-empty title, non-empty award, and at least one techStack entry for each project
2. WHEN a HackathonProject_Data entry includes a liveDemo field, THE liveDemo value SHALL be a valid URL format
3. THE HackathonProjects_Section SHALL contain exactly 4 project entries with unique id values

### Requirement 11: Image Error Handling

**User Story:** As a portfolio visitor, I want to see a graceful fallback when a project image fails to load, so that the card still looks presentable.

#### Acceptance Criteria

1. IF a TrophyCard image fails to load, THEN THE TrophyCard SHALL display a gradient placeholder with the project title's first letter

### Requirement 12: Hero Section Revamp

**User Story:** As a portfolio visitor, I want the hero section to feel authentic and direct me to the developer's strongest work, so that my first impression reflects the developer's real voice and achievements.

#### Acceptance Criteria

1. THE Hero_Section SHALL display a bio paragraph written in first-person conversational tone, replacing the previous corporate-style summary
2. THE Hero_Section SHALL display a primary CTA button labeled "See What I've Built" (replacing the previous "View Projects" label)
3. WHEN a user clicks the "See What I've Built" CTA, THE Hero_Section SHALL smooth-scroll the page to the element with id "hackathons"

### Requirement 13: About Section Rewrite

**User Story:** As a portfolio visitor, I want the about section to read like a real person wrote it, so that I get a genuine sense of the developer's background and personality.

#### Acceptance Criteria

1. THE About_Section SHALL display 3 paragraphs written in first-person conversational tone, replacing the previous corporate-style paragraphs
2. THE About_Section SHALL preserve the existing flip card details and data-driven content without modification

### Requirement 14: Projects Section Content Rewrite and Truncation

**User Story:** As a portfolio visitor, I want project descriptions that show personality and a scannable carousel that lets me dig deeper on demand, so that I can quickly browse projects without being overwhelmed by long text.

#### Acceptance Criteria

1. THE Projects_Section SHALL display personality-rich, first-person summaries for all 8 remaining projects (excluding Zeno)
2. WHEN a project summary exceeds 120 characters, THE Projects_Section SHALL truncate the summary at 120 characters with an ellipsis ("...")
3. WHEN a user clicks on a truncated project summary, THE Projects_Section SHALL expand the summary inline to show the full text
4. WHEN a user clicks on an expanded project summary, THE Projects_Section SHALL collapse the summary back to the truncated form

### Requirement 15: MetricsCounter Hackathon Wins

**User Story:** As a portfolio visitor, I want to see hackathon wins highlighted in the key stats, so that the developer's competitive achievements are immediately visible.

#### Acceptance Criteria

1. THE MetricsCounter SHALL display a "Hackathon Wins" metric with the value 4
2. THE MetricsCounter SHALL display a trophy icon alongside the "Hackathon Wins" metric

### Requirement 16: Recommendations Count Indicator

**User Story:** As a portfolio visitor, I want to see how many LinkedIn recommendations the developer has, so that I can gauge the breadth of professional endorsements.

#### Acceptance Criteria

1. THE Recommendations_Section SHALL display a subtitle text "4 recommendations from LinkedIn" below the section header

### Requirement 17: Contact Copyright Update

**User Story:** As a portfolio maintainer, I want the copyright year to be current, so that the site does not appear outdated.

#### Acceptance Criteria

1. THE Contact_Section SHALL display the copyright year as 2026

### Requirement 18: Footer Hackathon Winner Line

**User Story:** As a portfolio visitor, I want the footer to reinforce the developer's hackathon achievements, so that the competitive track record is visible even at the bottom of the page.

#### Acceptance Criteria

1. THE Footer SHALL display the text "4× Hackathon Winner" alongside the existing tech stack line
