# Design Document: Portfolio Hackathon Showcase

## Overview

This feature transforms the portfolio by introducing a dedicated "Hackathon Winning Projects" section — a visually elevated trophy case that sits before the general Projects section, giving hackathon wins the spotlight they deserve. The Zeno transfer learning project migrates from the general projects carousel into this new section alongside three new hackathon projects: Lofty Morning Handoff (GlobeHack S1 Winner), HackForge (WiCS ASU Best Accessibility Award), and PlanAI (Kiro Spark Challenge Best Impact Signal Award).

Beyond structural reorganization, this feature overhauls the portfolio's voice — replacing generic AI-sounding descriptions with authentic storytelling that conveys personality, the chaos of hackathon weekends, and the real decisions behind each project. The hackathon section gets a distinct visual treatment with trophy iconography, winner badges, animated gold/amber accents layered on top of the existing dark premium aesthetic, and a card layout that breaks from the carousel pattern to give each project room to breathe.

The general Projects section is also refactored: Zeno is removed, the remaining projects get personality-injected descriptions, and the section is retitled to distinguish it from the hackathon showcase.

## Architecture

```mermaid
graph TD
    subgraph App["App.tsx — Section Order"]
        NAV[Navigation]
        HERO[Hero]
        ABOUT[About]
        SKILLS[Skills]
        EXP[Experience]
        HACK["🏆 HackathonProjects (NEW)"]
        PROJ["Projects (Refactored)"]
        REC[Recommendations]
        TV[TrainingsVolunteer]
        EDU[Education]
        CONTACT[Contact]
        FOOTER[Footer]
        AI[AIChatAssistant]
    end

    NAV --> HERO --> ABOUT --> SKILLS --> EXP --> HACK --> PROJ --> REC --> TV --> EDU --> CONTACT --> FOOTER
    AI -.-> |floating widget| App

    subgraph DataLayer["Data Layer"]
        HD["hackathonProjects: HackathonProject[]"]
        PD["projects: Project[] (minus Zeno)"]
    end

    HACK --> HD
    PROJ --> PD

    subgraph SharedUI["Shared UI Components"]
        TC["TrophyCard"]
        TB["WinnerBadge"]
        TI["TechTag"]
        DL["DemoLink"]
    end

    HACK --> TC
    TC --> TB
    TC --> TI
    TC --> DL
```

## Sequence Diagrams

### Main User Flow — Scrolling Through Hackathon Section

```mermaid
sequenceDiagram
    participant User
    participant Viewport
    participant HackathonSection as HackathonProjects
    participant Card as TrophyCard
    participant Animation as Framer Motion

    User->>Viewport: Scrolls past Experience
    Viewport->>HackathonSection: Section enters viewport
    HackathonSection->>Animation: Trigger staggered entrance
    Animation->>HackathonSection: Animate section header (trophy icon + title)
    
    loop For each hackathon project card
        Animation->>Card: Staggered fade-up + scale
        Card->>Card: Render winner badge, project details
        Card->>Card: Gold accent border animation
    end

    User->>Card: Hovers on a TrophyCard
    Card->>Animation: Elevate card (y: -8px), intensify glow
    Card->>Card: Show expanded details (learnings, team)
    
    User->>Card: Clicks "Live Demo" link
    Card->>User: Opens demo URL in new tab
```

### Navigation Integration

```mermaid
sequenceDiagram
    participant User
    participant Nav as Navigation
    participant DOM

    Note over Nav: navItems updated to include "HACKATHONS"
    User->>Nav: Clicks "HACKATHONS" link
    Nav->>DOM: scrollToSection("hackathons")
    DOM->>User: Smooth scroll to HackathonProjects section
    Nav->>Nav: setActiveSection("hackathons")
```

## Components and Interfaces

### Component 1: HackathonProjects

**Purpose**: Top-level section component rendering the hackathon trophy case. Positioned between Experience and Projects in App.tsx. Uses lazy loading via React.lazy + Suspense.

**Interface**:
```typescript
// No props — self-contained section component
export function HackathonProjects(): JSX.Element
```

**Responsibilities**:
- Render section header with trophy icon and "Hackathon Wins" title
- Map over hackathon project data to render TrophyCard components
- Orchestrate staggered entrance animations via Framer Motion
- Responsive layout: 2-column grid on desktop, single column on mobile
- Section id="hackathons" for navigation scroll targeting

### Component 2: TrophyCard

**Purpose**: Individual hackathon project card with elevated visual treatment — gold/amber accent border, winner badge, expandable details.

**Interface**:
```typescript
interface TrophyCardProps {
  project: HackathonProject;
  index: number; // for stagger delay calculation
}

export function TrophyCard({ project, index }: TrophyCardProps): JSX.Element
```

**Responsibilities**:
- Render project title, subtitle, problem statement, tech stack tags
- Display WinnerBadge with award/placement info
- Show live demo link button (opens in new tab)
- Hover state: card elevation + gold glow intensification
- Expandable section for personal learnings and team info
- Staggered entrance animation based on index prop

### Component 3: WinnerBadge

**Purpose**: Small pill/badge component showing hackathon placement or award type.

**Interface**:
```typescript
interface WinnerBadgeProps {
  award: string; // e.g. "1st Place", "Best Innovation", "Winner"
  hackathonName?: string;
}

export function WinnerBadge({ award, hackathonName }: WinnerBadgeProps): JSX.Element
```

**Responsibilities**:
- Render trophy icon + award text in a pill shape
- Gold/amber color scheme (distinct from teal accent)
- Optional shimmer animation (similar to IEEE badge in Hero)

## Data Models

### HackathonProject

```typescript
interface HackathonProject {
  id: string;
  title: string;
  subtitle: string;
  hackathonName: string;
  award: string;
  period: string;
  problemSolved: string;
  description: string; // personality-rich, storytelling style
  techStack: string[];
  liveDemo?: string; // URL to deployed app
  github?: string; // URL to repo
  personalLearnings: string; // what you took away from the experience
  teamInfo?: string; // team size, your role
  image: string; // project screenshot or representative image
}
```

**Validation Rules**:
- `id` must be unique across all hackathon projects
- `title` is required, non-empty
- `award` is required (every project in this section is a winner)
- `techStack` must have at least 1 tag
- `liveDemo` if provided must be a valid URL
- `image` must be a valid URL or local asset path

### Refactored Project (existing, unchanged interface)

```typescript
// Existing interface stays the same — no breaking changes
interface Project {
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  tags: string[];
  image: string;
}
```

**Migration**: The Zeno project entry is removed from the `projects` array in Projects.tsx and recreated as a `HackathonProject` in the new section's data.

> **Design Decision: Zeno Migration — Anchor Preservation**
> Removing Zeno from the Projects section means any existing bookmarks or shared links pointing to Zeno within that section will break. To mitigate: if the Projects section previously used anchor-based deep links (e.g., `#project-zeno`), add a small invisible anchor element `<div id="project-zeno" />` inside the HackathonProjects section near the Zeno card, so old links still land in the right place. If no such anchoring existed, this is a non-issue.

## Algorithmic Pseudocode

### Section Rendering Algorithm

```typescript
// HackathonProjects.tsx — main render logic
function HackathonProjects() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedCard(prev => prev === id ? null : id);
  };

  // hackathonProjects data defined inline or imported from data file
  return (
    <section id="hackathons">
      {/* Section Header with trophy icon */}
      <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }}>
        <Trophy icon />
        <h2>"Hackathon" + <span teal>"Wins"</span></h2>
        <p>subtitle text with personality</p>
      </motion.div>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {hackathonProjects.map((project, index) => (
          <TrophyCard
            key={project.id}
            project={project}
            index={index}
            isExpanded={expandedCard === project.id}
            onToggle={() => toggleExpand(project.id)}
          />
        ))}
      </div>
    </section>
  );
}
```

**Preconditions:**
- hackathonProjects array is non-empty (exactly 4 projects: Lofty Morning Handoff, HackForge, PlanAI, Zeno)
- Each project has a unique id

**Postconditions:**
- All projects render as TrophyCard components
- Only one card can be expanded at a time (accordion behavior)
- Section is scroll-targetable via id="hackathons"

### Card Animation Stagger Algorithm

```typescript
// Stagger calculation for entrance animations
function getStaggerDelay(index: number): number {
  const BASE_DELAY = 0.15; // seconds between each card
  const MAX_DELAY = 0.6;   // cap so last cards don't wait too long
  return Math.min(index * BASE_DELAY, MAX_DELAY);
}

// Usage in TrophyCard
<motion.div
  initial={{ opacity: 0, y: 40, scale: 0.95 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{
    duration: 0.6,
    delay: getStaggerDelay(index),
    ease: [0.4, 0, 0.2, 1]
  }}
>
```

**Preconditions:**
- index is a non-negative integer
- BASE_DELAY and MAX_DELAY are positive numbers

**Postconditions:**
- Returns a delay value in [0, MAX_DELAY]
- Cards animate in sequence, not all at once
- Last cards don't wait excessively

### Navigation Update Algorithm

> **Design Decision: Nav Consolidation**
> Adding "HACKATHONS" to the existing 5-item nav (About, Skills, Experience, Projects, Contact) creates 6 items, which crowds the bar — especially on mobile. To keep it clean, "SKILLS" is merged into the "ABOUT" section (they're adjacent anyway, and skills are visible on the flip card). This keeps the nav at 5 items while adding the new hackathon link.

```typescript
// In Navigation.tsx — replace SKILLS with HACKATHONS in navItems
const navItems = [
  { label: "ABOUT", id: "about" },
  // SKILLS removed — folded into About section (flip card already shows skills)
  { label: "EXPERIENCE", id: "experience" },
  { label: "HACKATHONS", id: "hackathons" },  // NEW — replaces SKILLS slot
  { label: "PROJECTS", id: "projects" },
  { label: "CONTACT", id: "contact" },
];

// In useEffect scroll handler — replace "skills" with "hackathons" in sections array
const sections = [
  "home", "about", "experience",
  "hackathons", // NEW — replaces "skills"
  "projects", "trainings", "education", "contact"
];
```

**Preconditions:**
- "hackathons" section element exists in DOM when scroll handler runs
- Skills section still renders in the page (just not in the nav — users scroll through it naturally between About and Experience)

**Postconditions:**
- Navigation highlights "HACKATHONS" when that section is in view
- Clicking "HACKATHONS" scrolls to the section smoothly
- Nav stays at 5 items (no crowding on mobile)
- Skills section is still accessible by scrolling — it just doesn't have a dedicated nav link

## Key Functions with Formal Specifications

### Function 1: HackathonProjects()

```typescript
export function HackathonProjects(): JSX.Element
```

**Preconditions:**
- Component is rendered within App.tsx between Experience and Projects
- Framer Motion is available in the bundle

**Postconditions:**
- Returns a `<section id="hackathons">` element
- Contains exactly `hackathonProjects.length` TrophyCard children
- Section header includes trophy icon and styled title
- All animations trigger on viewport intersection (once: true)

**Loop Invariants:** N/A

### Function 2: TrophyCard({ project, index })

```typescript
export function TrophyCard({ project, index }: TrophyCardProps): JSX.Element
```

**Preconditions:**
- `project` is a valid HackathonProject with all required fields
- `index` is a non-negative integer

**Postconditions:**
- Renders a card with gold/amber accent border
- Displays WinnerBadge with project.award
- If project.liveDemo exists, renders a clickable demo link
- Hover state applies y: -8px elevation and glow effect
- Entrance animation delay is proportional to index

**Loop Invariants:** N/A

### Function 3: removeZenoFromProjects()

```typescript
// Not a runtime function — a code migration step
// Remove the Zeno entry from Projects.tsx projects array
// and add it as a HackathonProject in HackathonProjects.tsx
```

**Preconditions:**
- Zeno project exists in Projects.tsx projects array at index 1
- Zeno data is preserved for migration to HackathonProject format

**Postconditions:**
- Projects.tsx projects array has 8 entries (was 9)
- HackathonProjects data includes Zeno with enriched fields (award, personalLearnings, etc.)
- No data loss during migration

## Example Usage

```typescript
// In App.tsx — adding the new section
const HackathonProjects = lazy(() =>
  import("./components/HackathonProjects").then(module => ({
    default: module.HackathonProjects
  }))
);

// In the JSX, between Experience and Projects:
<Suspense fallback={<SectionSkeleton />}>
  <HackathonProjects />
</Suspense>

// Complete hackathon project data:
const hackathonProjects: HackathonProject[] = [
  {
    id: "lofty-morning-handoff",
    title: "Lofty Morning Handoff",
    subtitle: "AI-Powered Morning Briefing for Real Estate Agents",
    hackathonName: "GlobeHack S1",
    award: "Winner (GlobeHack S1)",
    period: "2026 — Built in 36 hours",
    problemSolved: "Real estate agents lose deals in the overnight window. Leads browse listings at 2 AM, submit pre-approval letters before dawn, and start comparing agents by 9 AM. By the time an agent opens their laptop, the window has closed.",
    description: "Lofty's AOS (Agent Operating System) works overnight so agents don't have to. Every morning, it delivers a narrated video briefing with AI-generated context, a ranked priority queue of 5 decisions with confidence scores, one-tap actions (approve, edit, delegate, snooze), and Ask Lofty (⌘K) — a natural language AI assistant powered by Llama 3.3-70B. Features include an animated particle canvas background, Web Speech API narration, a 5-factor weighted confidence score engine adjustable in real time, and an agents panel with overnight activity charts.",
    techStack: ["React", "TypeScript", "Web Speech API", "Llama 3.3-70B", "Particle Canvas", "sessionStorage/localStorage"],
    liveDemo: "https://lofty-morning-huddle.vercel.app/",
    personalLearnings: "36 hours, no sleep, and a lot of cold coffee. The biggest lesson? Web Speech API is criminally underused — we had narrated briefings working in under two hours. The scoring engine was the real beast though. We rewrote the weighting logic three times before it actually felt right to someone who isn't an engineer.",
    teamInfo: "Built in 36 hours (hackathon)",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwdGVjaG5vbG9neXxlbnwwfHx8fHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "hackforge",
    title: "HackForge",
    subtitle: "Case Management SaaS for Nonprofits",
    hackathonName: "2026 Spring WiCS ASU Hackathon",
    award: "Best Accessibility Award",
    period: "2026",
    problemSolved: "Nonprofit organizations need modern, accessible case management tools but are often stuck with outdated or expensive systems that don't support multi-tenancy, internationalization, or AI-powered insights.",
    description: "Modern, multi-tenant case management platform built for nonprofit organizations. Track clients, schedule visits, log services, measure outcomes, and generate AI-powered reports — all from a single dashboard. Features advanced RBAC with 35 granular permissions and 3 default roles, an AI-Powered Copilot with GPT-4o-mini, Google Gemini, and Mistral-7B, internationalization in English, Spanish, and French, real-time dashboard with Recharts visualizations, Stripe payments with checkout and webhook integration, property-based testing with fast-check and Pytest, and a 'Control Room' UI with dark mode and glassmorphism.",
    techStack: ["React 19", "Tailwind CSS", "Shadcn UI", "FastAPI", "Python 3.11", "MongoDB 7", "JWT", "GPT-4o-mini", "Google Gemini", "Mistral-7B", "Stripe", "SendGrid", "Docker", "GitHub Actions"],
    liveDemo: "https://hackforge-crm.vercel.app/login",
    personalLearnings: "Accessibility wasn't an afterthought — it was the whole thesis. We tested with screen readers before we had a logo. Wiring up three different LLMs (GPT-4o-mini, Gemini, Mistral) into one copilot taught me that the hard part isn't the AI — it's making the fallback graceful when one model is slow or down.",
    teamInfo: "Team of 4",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub25wcm9maXQlMjB0ZWFtJTIwdGVjaG5vbG9neXxlbnwwfHx8fHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "planai",
    title: "PlanAI",
    subtitle: "AI Agent Swarm Platform",
    hackathonName: "Kiro Spark Challenge",
    award: "Best Impact Signal Award",
    period: "2026",
    problemSolved: "Complex workflows like building permit approvals, legal document review, healthcare claims processing, and financial auditing require weeks of manual effort. Organizations need a way to deploy specialized AI agents that work in parallel to automate these processes.",
    description: "Deploy thousands of specialized AI agents that work in parallel to automate complex workflows — document reviews, compliance checks, data analysis, and more. What used to take weeks now takes a coffee break. Features a Workflow Builder for creating workflows with categories, validation rules, and reference documents, Agent Swarm Execution launching hundreds of agents in parallel, Chain of Thought Visibility to watch each agent's reasoning in real-time, a full audit trail with pass/fail/warning results, a 3D Map Viewer for agent-linkable geospatial workflows, and an analytics dashboard for performance metrics.",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS 4", "shadcn/ui"],
    liveDemo: "https://aiplan-seven.vercel.app/",
    personalLearnings: "Turns out, watching 200 AI agents think at the same time is mesmerizing — and completely useless without good UX. The chain-of-thought viewer went through four iterations before it stopped being overwhelming. Biggest takeaway: if your user can't explain what the system did in one sentence, your UI failed.",
    teamInfo: "Hackathon project",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMGFnZW50cyUyMGF1dG9tYXRpb258ZW58MHx8fHx8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "zeno",
    title: "Zeno",
    subtitle: "Transfer Learning Toolkit",
    hackathonName: "AI Principled Spark Challenge",
    award: "Best Project Award",
    period: "Feb 2026 – Mar 2026",
    problemSolved: "Image classification tasks require large labeled datasets and long training times. Transfer learning with pretrained CNN backbones enables high accuracy with less data and faster iteration, but needs standardized tooling for consistent evaluation.",
    description: "Transfer learning project fine-tuning pretrained CNN backbones (ResNet, Inception, MobileNet) for image classification. Implemented standardized preprocessing, augmentation, training loops with early stopping, and experiment tracking for consistent model evaluation.",
    techStack: ["Python", "PyTorch", "TensorFlow", "CNN", "Transfer Learning", "CUDA"],
    personalLearnings: "I spent two days convinced MobileNet was the answer. It wasn't. ResNet wiped the floor with it once I stopped freezing too many layers. The real win was building the experiment tracker — without it, I would've lost track of which run was which by hour three.",
    teamInfo: "Competition project",
    image: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFuc2Zlcilub2lkfGVufDB8fHx8fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: TrophyCard renders all required project fields

*For any* valid HackathonProject data object, rendering a TrophyCard with that data SHALL produce output containing the project title, subtitle, problem statement, description, all tech stack tags, and a WinnerBadge displaying the award text.

**Validates: Requirements 2.1, 2.2**

### Property 2: External links include security attributes

*For any* HackathonProject with a liveDemo or github URL, the rendered TrophyCard SHALL include a link with target="_blank" and rel="noopener noreferrer" for that URL. If liveDemo is not defined, no demo link SHALL be rendered.

**Validates: Requirements 2.3, 8.1, 8.2**

### Property 3: Expanded card displays personal learnings and team info

*For any* valid HackathonProject, when the TrophyCard is in the expanded state, the rendered output SHALL contain the personalLearnings text and teamInfo text from that project's data.

**Validates: Requirement 3.1**

### Property 4: Accordion exclusivity

*For any* sequence of expand/collapse actions on TrophyCards within the HackathonProjects section, at most one TrophyCard SHALL be in the expanded state at any given time. Expanding a card while another is expanded SHALL collapse the previously expanded card. Expanding an already expanded card SHALL collapse it.

**Validates: Requirements 3.2, 3.3**

### Property 5: Expand/collapse control accessibility

*For any* TrophyCard, the expand/collapse control SHALL have appropriate ARIA attributes (aria-expanded reflecting current state) and SHALL be operable via keyboard (Enter and Space keys).

**Validates: Requirements 3.4, 3.5**

### Property 6: Animation stagger delay is bounded

*For any* non-negative integer card index i, getStaggerDelay(i) SHALL return a value equal to min(i * 0.15, 0.6), ensuring the delay is always in the range [0, 0.6] seconds.

**Validates: Requirements 7.1, 7.2**

### Property 7: Hackathon project data integrity

*For any* entry in the hackathonProjects data array, the entry SHALL have a unique id, a non-empty title, a non-empty award, and at least one techStack entry. If a liveDemo field is present, its value SHALL be a valid URL format.

**Validates: Requirements 10.1, 10.2**

### Property 8: Image load failure fallback

*For any* TrophyCard whose project image fails to load, the TrophyCard SHALL display a gradient placeholder containing the first letter of the project title.

**Validates: Requirement 11.1**

### Property 9: Project summary truncation correctness

*For any* project summary string exceeding 120 characters, the Projects_Section SHALL display exactly the first 120 characters followed by an ellipsis ("..."). For any summary of 120 characters or fewer, the full text SHALL be displayed without truncation.

**Validates: Requirement 14.2**

### Property 10: Project summary expand/collapse round-trip

*For any* truncated project summary, clicking to expand SHALL reveal the full original text, and clicking again to collapse SHALL return the display to the truncated form with ellipsis — the truncated text after a round-trip SHALL be identical to the initial truncated text.

**Validates: Requirements 14.3, 14.4**

## Error Handling

### Error Scenario 1: Missing Hackathon Project Image

**Condition**: A hackathon project's image URL fails to load (404, network error)
**Response**: Fall back to a gradient placeholder with the project's first letter, similar to how ImageWithFallback works in the existing codebase
**Recovery**: Use the existing `ImageWithFallback` component from `src/components/figma/ImageWithFallback.tsx`

### Error Scenario 2: Live Demo Link Unavailable

**Condition**: A hackathon project's liveDemo URL points to a site that's down
**Response**: The link still renders and opens — we don't pre-validate external URLs. The user sees the external site's error page.
**Recovery**: No client-side recovery needed. The portfolio itself remains functional.

### Error Scenario 3: Lazy Load Failure

**Condition**: HackathonProjects chunk fails to load (network issue)
**Response**: Suspense fallback (SectionSkeleton) remains visible. ErrorBoundary catches if the chunk permanently fails.
**Recovery**: User can refresh the page. The existing ErrorBoundary component handles this gracefully.

## Testing Strategy

### Unit Testing Approach

- Test that `hackathonProjects` data array contains exactly 4 entries (Zeno, Lofty Morning Handoff, HackForge, PlanAI)
- Test that all required fields are present and non-empty for each entry
- Test that each project has a unique `id`
- Test that `getStaggerDelay` returns values within [0, MAX_DELAY]
- Test that Zeno is NOT present in the general `projects` array
- Test that navigation items include "HACKATHONS" between "EXPERIENCE" and "PROJECTS" and do NOT include "SKILLS"
- Test that all `liveDemo` URLs are valid URL format

### Property-Based Testing Approach

**Property Test Library**: fast-check

- For any array of N hackathon projects, the stagger delay for the last card never exceeds MAX_DELAY
- For any HackathonProject, if liveDemo is defined, it matches a URL pattern
- For any combination of expand/collapse actions, at most one card is expanded

### Integration Testing Approach

- Render App.tsx and verify section order: Experience → HackathonProjects → Projects
- Click "HACKATHONS" nav link and verify scroll target exists
- Verify that the Zeno project appears in hackathon section and NOT in general projects
- Test responsive layout at 768px breakpoint (grid columns change)

## Performance Considerations

- HackathonProjects is lazy-loaded via React.lazy + Suspense, matching the existing pattern
- Images should use the existing ImageWithFallback component for graceful loading
- Framer Motion animations use `viewport={{ once: true }}` to avoid re-triggering
- The section uses a simple grid layout (no carousel), which is lighter than the Projects carousel
- Gold/amber glow effects use CSS box-shadow (GPU-accelerated) rather than JS-driven animations
- Keep the hackathon projects array small (4 items) — no pagination needed

## Security Considerations

- All external demo links use `rel="noopener noreferrer"` and `target="_blank"`
- No user input is collected in this section — all data is hardcoded
- Image URLs should be from trusted sources (Unsplash, Vercel deployments)
- No API calls or dynamic data fetching

## Dependencies

- `react` / `react-dom` — existing
- `framer-motion` (imported as `motion/react`) — existing
- `lucide-react` — existing (for Trophy, ExternalLink, ChevronDown icons)
- No new dependencies required

## Visual Design Specifications

### Trophy Case Color Palette (Layered on Existing Theme)

| Token | Value | Usage |
|-------|-------|-------|
| Gold Accent | `#f59e0b` (amber-500) | Winner badge bg, card border glow |
| Gold Light | `rgba(245, 158, 11, 0.15)` | Card hover glow, badge background |
| Gold Border | `rgba(245, 158, 11, 0.3)` | Card border on hover |
| Trophy Icon | `#fbbf24` (amber-400) | Section header trophy icon |

### TrophyCard Visual Spec

```
┌─────────────────────────────────────────┐
│ ┌──────────────────┐                    │
│ │  🏆 Winner Badge │  ← gold pill       │
│ └──────────────────┘                    │
│                                         │
│  Project Title          ← 24px, white   │
│  Subtitle               ← 14px, teal    │
│                                         │
│  Problem / Description  ← 16px, #adacac │
│  (personality-rich storytelling)         │
│                                         │
│  ┌─────┐ ┌─────┐ ┌─────┐              │
│  │ Tag │ │ Tag │ │ Tag │  ← tech stack │
│  └─────┘ └─────┘ └─────┘              │
│                                         │
│  [▶ Live Demo]  [↓ Read More]           │
│                                         │
│  ┌─ Expandable ────────────────────┐    │
│  │ Personal Learnings              │    │
│  │ Team Info                       │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘

Card: rgba(255,255,255,0.03) bg
Border: 1px solid #363636, left-border 3px solid #f59e0b
Hover: y: -8px, box-shadow with gold glow
Border-radius: 16px
```

### Section Layout

```
┌──────────────────────────────────────────────────┐
│  🏆  Hackathon                                    │
│      Wins                    ← 70px, Space Grotesk│
│  "Built under pressure, shipped with pride"       │
│                                                    │
│  ┌──────────────────┐  ┌──────────────────┐      │
│  │ Lofty Morning    │  │  HackForge       │      │
│  │ Handoff          │  │  TrophyCard      │      │
│  │ TrophyCard       │  │                  │      │
│  └──────────────────┘  └──────────────────┘      │
│                                                    │
│  ┌──────────────────┐  ┌──────────────────┐      │
│  │  PlanAI          │  │  Zeno            │      │
│  │  TrophyCard      │  │  TrophyCard      │      │
│  └──────────────────┘  └──────────────────┘      │
└──────────────────────────────────────────────────┘
```

## Files to Create / Modify

| File | Action | Description |
|------|--------|-------------|
| `src/components/HackathonProjects.tsx` | CREATE | New section component with TrophyCard, WinnerBadge |
| `src/components/Projects.tsx` | MODIFY | Remove Zeno from projects array, update descriptions, add "read more" truncation |
| `src/components/Navigation.tsx` | MODIFY | Replace "SKILLS" with "HACKATHONS" in navItems (keeps nav at 5 items) |
| `src/App.tsx` | MODIFY | Import and render HackathonProjects between Experience and Projects |

## Broader Portfolio Revamp — Human-First Overhaul

Beyond the hackathon section, the entire portfolio gets a voice and content refresh to feel less AI-generated and more like a real person's site. This section documents changes to existing sections.

### Portfolio Purpose

This portfolio targets AI/ML engineering and backend development roles. Every section should reinforce: "I build things that work at scale, I ship under pressure, and I can explain what I did without sounding like a press release."

### Hero Section Revamp

**Current problem**: Bio reads like a LinkedIn summary generator wrote it. "Proven track record of delivering measurable results" — nobody talks like that.

**Changes to `src/components/Hero.tsx`**:
- Rewrite bio paragraph to sound human:
  - Before: "Published IEEE researcher with 4+ years of experience in backend development, cloud computing, and machine learning systems. Proven track record of delivering measurable results with expertise in Python, Java, microservices architecture, and deep learning frameworks."
  - After: "I build backend systems and ML pipelines that handle millions of records without breaking a sweat. Published in IEEE, currently at ASU for my Master's, and I've spent the last 4 years migrating enterprise systems, training models, and winning hackathons."
- Update "View Projects" CTA to scroll to hackathons section instead of projects (the trophy case is the stronger first impression)
- Rename the CTA from "View Projects" to "See What I've Built" to match the hackathon destination — clicking "View Projects" and landing on "Hackathon Wins" is a naming mismatch that confuses visitors

### About Section Revamp

**Current problem**: Three paragraphs of corporate-speak. "I'm passionate about leveraging AI and scalable backend systems to solve complex problems and drive measurable business impact" — this is the exact sentence AI generates for everyone.

**Changes to `src/components/About.tsx`**:
- Rewrite paragraph 1: "I'm a backend engineer who got pulled into ML and never looked back. Right now I'm at Arizona State doing my Master's in Software Engineering, but before that I spent 4 years at Cognizant migrating systems that were older than some of my teammates."
- Rewrite paragraph 2: "My sweet spot is the messy middle — where the data pipeline meets the microservice meets the model that needs to actually work in production. I've moved 8 million records without dropping a single one, sped up queries by 30%, and published a paper on catching deepfakes."
- Rewrite paragraph 3: "When I'm not debugging production issues or fine-tuning models, I'm probably at a hackathon building something ridiculous in 36 hours."
- Flip card details stay the same (they're data-driven, not prose)

### Projects Section Revamp

**Current problem**: Project summaries are dry feature lists. "Service-oriented platform that computes engineering metrics" — who cares?

> **Design Decision: Carousel Card Copy Length**
> The personality-injected rewrites below are longer than the original dry summaries (30-50 words vs. 15-20). The existing carousel card format may clip or overflow with this much text. Two options: (a) widen the cards slightly, or (b) add a "read more" truncation at ~25 words with expand-on-click. Option (b) is recommended — it keeps the carousel scannable while letting curious visitors dig in. Implementation: truncate `summary` at 120 characters with "..." and expand inline on click.

**Changes to `src/components/Projects.tsx`**:
- Remove Zeno (migrated to hackathon section)
- Rewrite remaining project summaries with personality:
  - RepoPulse: "Ever wonder how much code your team actually ships vs. how much they churn? RepoPulse pulls commit and PR history from GitHub, crunches the numbers (LOC, churn, WIP, cycle time), and pipes it all into Grafana dashboards. Built because I got tired of guessing."
  - AgileAlliance: "Jira costs too much and does too much. So I built a leaner version — user stories, sprint planning, Kanban boards, and the analytics that actually matter (throughput, WIP, cycle time). Role-based access, activity history, the works."
  - Agent AI Workflow: "I automated my own job search. This n8n-powered system handles applications end-to-end — LinkedIn scraping, resume tailoring, follow-ups. Cut my application time by 80%. Yes, I used AI to find a job in AI."
  - Fruit Quality Classification: "Trained a CNN to tell the difference between a fresh apple and a sad one. 96% accuracy across 6 fruit types. ResNet-50 backbone, Flask API, deployed and working."
  - Face Mask Detection: "Built during COVID when everyone was arguing about masks. MobileNetV2 running at 30 FPS, 94% accuracy. Real-time, real useful."
  - Stock Market Prediction: "LSTM + Transformer hybrid that predicts market direction with 85% accuracy. Not financial advice, but the model doesn't lie."
  - Amazon Sentiment Analysis: "BERT on 50K+ Amazon reviews. 92% accuracy on multi-aspect sentiment. Turns out people are very specific about why they hate a product."
  - Digit Detection in Audio: "MFCC features + CNN to recognize spoken digits. 89% accuracy across accents. The kind of project that makes you appreciate how hard speech recognition actually is."

### Recommendations Section Polish

**Current state**: Already good — marquee with real LinkedIn recommendations. No content changes needed.

**Minor visual tweak to `src/components/Recommendations.tsx`**:
- Add a subtle count indicator: "4 recommendations from LinkedIn" below the section header
- No other changes — the marquee pattern works well

### Contact Section Update

**Changes to `src/components/Contact.tsx`**:
- Update copyright year from 2025 to 2026

### Footer Update

**Changes to `src/components/Footer.tsx`**:
- Add "Hackathon Winner × 4" as a subtle flex next to the tech stack line
- Updated text: "Built with React, Tailwind CSS & Motion · 4× Hackathon Winner"

### MetricsCounter Update

**Current state**: The `MetricsCounter` component displays key stats (likely years of experience, projects completed, etc.). With 4 hackathon wins now being a headline feature, the counter should reflect this.

**Changes to `src/components/MetricsCounter.tsx`**:
- Add a "Hackathon Wins" metric with value `4` and a trophy icon
- If the counter already has 3-4 metrics, consider replacing the least impactful one to avoid clutter — or add it as a 4th/5th metric if the layout supports it

### FixedResumeButton — No Changes

The `FixedResumeButton` component is a floating CTA for resume download. No changes needed — it's independent of the content revamp.

### Files to Create / Modify (Updated — Full Revamp)

| File | Action | Description |
|------|--------|-------------|
| `src/components/HackathonProjects.tsx` | CREATE | New hackathon trophy case section |
| `src/components/Projects.tsx` | MODIFY | Remove Zeno, rewrite all project summaries with personality, add "read more" truncation for longer copy |
| `src/components/Navigation.tsx` | MODIFY | Replace "SKILLS" with "HACKATHONS" nav link (keeps nav at 5 items) |
| `src/App.tsx` | MODIFY | Add HackathonProjects between Experience and Projects |
| `src/components/Hero.tsx` | MODIFY | Rewrite bio, rename CTA to "See What I've Built", retarget to hackathons section |
| `src/components/About.tsx` | MODIFY | Rewrite all 3 bio paragraphs |
| `src/components/Contact.tsx` | MODIFY | Update copyright year to 2026 |
| `src/components/Footer.tsx` | MODIFY | Add hackathon winner count |
| `src/components/Recommendations.tsx` | MODIFY | Add recommendation count indicator |
| `src/components/MetricsCounter.tsx` | MODIFY | Add "Hackathon Wins: 4" metric with trophy icon |

## Open Questions (Resolved)

All project details, images, and personal learnings are finalized. No open items remain.

## Brainstorm Review — Design Decisions Log

The following decisions were made during the brainstorm review phase to improve the original design:

| # | Decision | Alternatives Considered | Rationale |
|---|----------|------------------------|-----------|
| 1 | Replace "SKILLS" with "HACKATHONS" in nav (keep 5 items) | Add "HACKATHONS" as 6th item; combine About+Skills into one section | 6 items crowds mobile nav. Skills section still renders in page flow — it just loses its dedicated nav link. Visitors scroll through it naturally between About and Experience. |
| 2 | Rename Hero CTA from "View Projects" to "See What I've Built" | "View Hackathon Wins"; keep "View Projects" | "View Projects" landing on "Hackathon Wins" is a naming mismatch. "See What I've Built" is destination-agnostic and works whether the CTA points to hackathons or projects in the future. |
| 3 | Add "read more" truncation to Projects carousel cards | Widen carousel cards; keep long text as-is | Personality-injected summaries are 30-50 words vs. original 15-20. Truncating at 120 chars with expand-on-click keeps the carousel scannable without sacrificing the new voice. |
| 4 | Add invisible anchor for Zeno migration | Do nothing; add a redirect | If any bookmarks or shared links pointed to Zeno in the Projects section, they'd break. A hidden `<div id="project-zeno" />` near the Zeno TrophyCard preserves old links at zero cost. |
| 5 | Add "Hackathon Wins: 4" to MetricsCounter | Leave MetricsCounter unchanged; add to Footer only | The MetricsCounter is a high-visibility component. 4 hackathon wins is a strong signal that deserves to be in the stats, not just buried in the footer. |
