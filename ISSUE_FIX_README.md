# Manual Fix Guide for Reported Issues

This document explains how to resolve the UI/UX problems that were observed on the live site.

---

## 1. Profile page: "Edit profile" and "Settings" buttons

**Problem**: On /profile both buttons do nothing, so users cannot change their details.

**Resolution steps**
1. Edit src/app/profile/page.tsx.
2. Give each button a real destination. For example:
   - Edit Profile → new route /profile/edit (or reuse /onboarding/artist for artists, /profile/organizer for organizers, etc.).
   - Settings → account-settings page or modal.
3. Use Next.js Link or a click handler that opens the correct form/modal.
4. Test with viewer, artist, and organizer roles.

Optional: create src/app/profile/edit/page.tsx and move existing onboarding form elements into reusable components.

---

## 2. Events listing header (page: /events)

**Problem**: The hero header looks unfinished (blocky “UPCOMING EVENTS” label, awkward spacing).

**Resolution steps**
1. Update the hero copy and layout inside src/app/events/page.tsx.
2. Refine Tailwind classes (padding, typography, alignment) to improve visual hierarchy.
3. Preview on both mobile and desktop to confirm the new layout feels polished.

---

## 3. Event details pricing (page: /event-details)

**Problem**: Ticket pricing cards appear clickable but do not trigger anything.

**Resolution steps**
1. Locate the pricing grid in src/app/event-details/page.tsx.
2. Wrap each card in a Link or utton that either:
   - Opens a registration modal,
   - Scrolls to the registration section, or
   - Navigates to /event/{id}/register.
3. Add hover styles to signal interactivity.
4. Test each price tier to ensure a real action happens.

---

## 4. Artist profile actions (page: /artist/[id])

**Problem**: "Contact artist", "Share", and "Favorite" buttons are placeholders.

**Resolution steps**
1. Update src/app/profile/artist/page.tsx (and the client component src/app/artist/[id]/ArtistProfileClient.tsx when necessary).
2. Implement real handlers:
   - Contact: open a mailto link, contact modal, or booking form.
   - Share: trigger the Web Share API or copy the profile URL.
   - Favorite: persist the state locally or call the backend to save favorites.
3. Replace placeholder alerts with genuine logic and user feedback (toast/snackbar).

---

## Deployment checklist

1. Run 
pm run build.
2. Deploy with irebase deploy --only hosting.
3. Smoke-test /profile, /events, /event-details, and /artist/[id] on the live site.

---

## Git reminder

This workspace is not currently a Git repository (git status → “not a git repository”). If you want to track these fixes:

`
git init
git remote add origin <your-remote-url>
`

Commit and push once the fixes are applied.
