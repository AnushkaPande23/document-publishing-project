# UI Design Overview

## Design system
- **Font:** DM Sans (headings and body); clean, modern.
- **Colors:** Primary blue (#0d47a1), success green, warning orange; light background (#f5f7fa), white cards.
- **MUI:** Theming with rounded corners (10px), soft shadows, no all-caps buttons.

## Public side (no login)
- **Header:** App title “Product Documentation” + “Admin” link; simple bar with border.
- **Product list:** Grid of cards (3 columns desktop, 2 tablet, 1 mobile). Each card: product name, status chip (Active/Inactive/Draft), category, last updated, document count. Hover lift. Click → product detail.
- **Product detail:**
  - **Above the fold:** Name, organization, status badge, last updated, disclaimer (info alert).
  - **Sections:** Summary (text), then Documents.
  - **Document list:** Card with list of “Type · vX” and status; click to select and view.
  - **Viewer:** PDF (react-pdf) or image; page nav + zoom; banner “Current version” (green) or “Superseded” (warning). No download/edit.
  - **Footer:** Short transparency/read-only note.

## Admin side (after login)
- **Layout:** Top app bar (title + user email) + persistent sidebar (Drawer) on desktop; hamburger + overlay drawer on mobile.
- **Sidebar:** Dashboard, Categories, Products, Documents, “View public site”, Logout.
- **Auth:** Centered card for Login/Signup; one-time signup then login only.
- **Dashboard:** Three stat cards (Categories, Products, Documents).
- **Categories:** Table (desktop) or cards (mobile); Add/Edit/Delete; modal for add/edit.
- **Products:** Table/cards; Add/Edit with category dropdown, status, summary, disclaimer; last updated and doc count shown.
- **Documents:** Upload form (product, document type, version, file); table/cards list with filter by product (including “All”).

## Responsive
- **Mobile-first:** Single column where needed; tables become stacked cards on small screens.
- **Drawer:** Collapses to overlay on small breakpoint.
- **Viewer:** Full width on small screens; comfortable width on large.

## Accessibility & UX
- Clear labels and hierarchy; status conveyed by color and text.
- Buttons and list items have sufficient touch targets.
- Alerts for errors and for version state (current vs superseded).
