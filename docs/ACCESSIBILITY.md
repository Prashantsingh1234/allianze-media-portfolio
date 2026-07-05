# Accessibility

## Standard

The project targets WCAG 2.2 AA for public marketing experiences.

## Built-In Practices

- Skip link targets `#main-content`.
- Navigation and forms use semantic HTML.
- Menus and dialogs use keyboard-aware behavior.
- `useFocusTrap` supports focus containment for overlays.
- Motion includes reduced-motion handling.
- Tests include accessibility-oriented route and form coverage.

## Checklist

- Every page has one clear main landmark.
- Interactive elements are reachable by keyboard.
- Focus states are visible.
- Form labels, errors, and status messages are announced.
- Images use useful alt text or are intentionally decorative.
- Text and UI controls meet contrast requirements.
- Motion is optional for users who request reduced motion.

## Manual QA

- Navigate every route with Tab, Shift+Tab, Enter, Escape, and arrow keys where relevant.
- Test at 320px width and common desktop widths.
- Test light and dark theme states.
- Review forms with a screen reader before connecting live submission.
