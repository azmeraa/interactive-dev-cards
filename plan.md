# Implementation Plan - Projects Component Integration

This plan outlines the steps to integrate a new `Projects` section into the existing React application. The component will display a list of data analysis projects with motion animations using Framer Motion and icons from Lucide React.

## Scope Summary
- Create a new `Projects` component using the provided code.
- Ensure dependencies (`framer-motion`, `lucide-react`) are present.
- Integrate the `Projects` component into the main `App.tsx`.
- Apply consistent styling using existing Tailwind/CSS variables.

## Affected Areas
- `src/components/Projects.tsx`: New component file.
- `src/App.tsx`: Main entry point where the component will be rendered.
- `package.json`: Dependency check for `framer-motion` and `lucide-react`.

## Assumptions & Open Questions
- **Assumption:** The environment uses `bun` as the package manager based on `bun.lock`.
- **Assumption:** Tailwind CSS is correctly configured (confirmed by `vite.config.ts` and `src/index.css`).
- **Open Question:** Should the projects be extracted to a separate data file for future scalability? (Decided: Keep in component for now as per user request).

## Phases

### Phase 1: Dependency Installation
- Check if `framer-motion` and `lucide-react` are installed.
- Install them if missing.
- **Owner:** frontend_engineer

### Phase 2: Component Creation
- Create `src/components/Projects.tsx`.
- Implement the component using the provided React code.
- Ensure proper TypeScript typing for the project objects.
- **Owner:** frontend_engineer

### Phase 3: Main Layout Integration
- Update `src/App.tsx` to import and render the `Projects` component.
- Ensure the layout is responsive and centered.
- **Owner:** frontend_engineer

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Setup dependencies, create component, and integrate into App.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** Phase 1, 2, 3
- **Scope:** 
    - Check `package.json`. If `framer-motion` or `lucide-react` are missing, run `bun add framer-motion lucide-react`.
    - Create `src/components/Projects.tsx` with the provided code.
    - Update `src/App.tsx` to include `<Projects />`.
- **Files:** 
    - `package.json`
    - `src/components/Projects.tsx` (New)
    - `src/App.tsx`
- **Depends on:** none
- **Acceptance criteria:** 
    - Projects section displays correctly with "FIFA 21" and "Banking" projects.
    - Animation (framer-motion) triggers when scrolling into view.
    - GitHub links open in a new tab.
    - No TypeScript errors or build failures.
