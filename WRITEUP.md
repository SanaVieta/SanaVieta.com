# Add carousel image modal and AI content notice

## Changes
- Product carousel: clicking an image opens it over a dimmed background. Clicking the background
  or pressing Escape closes it. Uses the existing dialog component.
- Footer: added "Some content on this website was generated using AI."

## Verification
- Type check and Vitest (3 tests) pass.
- In the browser: the first image opened, Escape and a background click closed it, and the
  footer notice showed.

## Note
- The modal has no visible close button, by request.
