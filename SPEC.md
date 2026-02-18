# Tab Recall - Specification Document

## 1. Project Overview

**Project Name:** Tab Recall  
**Type:** Web Application (Browser Extension ready)  
**Core Functionality:** A productivity tool that lets users save browser tabs with a reason/note, and reminds them later why they opened those tabs.  
**Target Users:** People who frequently open many tabs and forget their original intent.

---

## 2. UI/UX Specification

### Layout Structure

**Single Page Application with Sections:**

- **Header** - App title and tagline
- **Quick Add Panel** - Primary input area for adding new tabs
- **Active Tabs List** - Main content area showing saved tabs
- **Empty State** - Shown when no tabs are saved

**Responsive Breakpoints:**

- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (adaptive padding)
- Desktop: > 1024px (centered max-width 800px)

### Visual Design

**Color Palette:**

- Background: `#0d1117` (deep space black)
- Surface: `#161b22` (card background)
- Surface Hover: `#21262d` (elevated surface)
- Primary Accent: `#58a6ff` (electric blue)
- Secondary Accent: `#f78166` (coral orange)
- Success: `#3fb950` (green)
- Text Primary: `#e6edf3` (off-white)
- Text Secondary: `#8b949e` (muted gray)
- Border: `#30363d` (subtle border)

**Typography:**

- Font Family: `'Outfit', sans-serif` (headings), `'DM Sans', sans-serif` (body)
- App Title: 32px, bold, gradient text (primary to secondary)
- Tagline: 16px, text-secondary
- Tab Title: 15px, semibold
- Tab Reason: 14px, regular
- Timestamps: 12px, text-secondary

**Spacing System:**

- Container padding: 24px (mobile: 16px)
- Card padding: 20px
- Element gap: 12px
- Border radius: 12px (cards), 8px (inputs/buttons)

**Visual Effects:**

- Cards: subtle glow on hover (`box-shadow: 0 0 20px rgba(88, 166, 255, 0.1)`)
- Buttons: scale transform on hover (1.02)
- Input focus: glow ring in primary accent color
- Smooth transitions: 200ms ease-out

### Components

**1. Header**

- App logo/icon (📑 emoji or SVG)
- Title: "Tab Recall"
- Subtitle: "Remember why you opened that tab"

**2. Quick Add Panel**

- URL input field (optional - can auto-detect or manual entry)
- Tab title input field (auto-filled if URL provided)
- Reason/note textarea (required) - placeholder: "Why are you opening this?"
- "Save Tab" button (primary style)

**3. Tab Card**

- Tab favicon (if available)
- Tab title (truncated with ellipsis if too long)
- Reason/note (the key information)
- Timestamp (when saved)
- "Open Tab" button (secondary)
- "Delete" button (ghost style, danger color)
- Hover state shows full title on hover tooltip

**4. Empty State**

- Illustration/icon (📭)
- Message: "No tabs saved yet"
- Subtext: "Add your first tab to start tracking why you opened it"

**5. Notification Toast**

- Appears on successful save/delete
- Auto-dismisses after 3 seconds
- Position: bottom-right

---

## 3. Functionality Specification

### Core Features

**1. Add Tab with Reason**

- User enters URL (optional - defaults to "Untitled Tab")
- User enters tab title (optional - can be extracted from URL)
- User enters reason/note (required)
- Timestamp automatically recorded
- Tab saved to localStorage

**2. View Saved Tabs**

- Display all saved tabs in a scrollable list
- Sort by: most recent first
- Show: title, reason, timestamp
- Show favicon when available

**3. Open Saved Tab**

- Click "Open" button opens the URL in new tab
- Uses `window.open()` with `_blank` target

**4. Delete Tab**

- Click delete removes tab from list
- Confirmation not required (can undo via re-adding)
- Smooth fade-out animation

**5. Data Persistence**

- All data stored in localStorage
- Key: `tabrecall_tabs`
- Data structure: `Array<{id, url, title, reason, timestamp}>`

### User Interactions

1. **Adding a tab:**
   - Fill in reason → (optional: URL, title) → Click Save → Toast confirmation → Card appears in list

2. **Opening a tab:**
   - Click Open button → New tab opens with saved URL

3. **Deleting a tab:**
   - Click delete → Card fades out → Removed from list

### Edge Cases

- Empty reason: Show validation error
- Very long title/reason: Truncate with ellipsis, show full on hover
- No URL provided: Use placeholder "Untitled"
- localStorage unavailable: Show error message
- Duplicate URLs: Allow (different reasons for same URL)

---

## 4. Acceptance Criteria

1. ✅ User can add a new tab with a reason
2. ✅ User can view all saved tabs with their reasons
3. ✅ User can open a saved tab in a new window
4. ✅ User can delete a saved tab
5. ✅ Data persists after page refresh (localStorage)
6. ✅ Empty state shown when no tabs exist
7. ✅ Responsive design works on mobile and desktop
8. ✅ Toast notifications appear for actions
9. ✅ Form validation prevents saving without reason
10. ✅ Timestamps display correctly
