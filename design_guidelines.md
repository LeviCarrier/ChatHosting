# Design Guidelines: Real-Time Chat Room Application

## Design Approach

**Selected Approach**: Design System with Chat Application References

**Justification**: This is a utility-focused, real-time communication platform where efficiency, clarity, and usability are paramount. Drawing inspiration from Discord's role-based UI and Slack's clean messaging interface, combined with Material Design principles for consistency.

**Core Principles**:
- Clarity in role hierarchy and permissions
- Efficient real-time message display
- Accessible admin controls
- Consistent dark mode throughout

---

## Color Palette

### Dark Mode (Primary)
- **Background**: 220 15% 12% (deep navy-gray)
- **Surface**: 220 13% 18% (elevated panels)
- **Surface Elevated**: 220 12% 22% (modals, dropdowns)
- **Border**: 220 13% 28% (subtle dividers)

### Role Colors
- **Owner Accent**: 0 75% 55% (vibrant red for Owner role)
- **Co-Owner Accent**: 190 85% 50% (bright cyan for Co-Owner role)
- **Default User**: 220 10% 70% (neutral gray)

### Functional Colors
- **Primary Action**: 220 90% 56% (blue for CTAs)
- **Success**: 142 72% 45% (green for confirmations)
- **Warning**: 38 92% 50% (amber for suspensions)
- **Danger**: 0 75% 55% (red for bans/kicks)
- **Text Primary**: 220 10% 95% (high contrast)
- **Text Secondary**: 220 10% 65% (muted)

---

## Typography

**Font Family**: 
- Primary: 'Inter' (Google Fonts) for UI elements
- Monospace: 'JetBrains Mono' for timestamps and system messages

**Scale**:
- Display (Room Headers): text-2xl font-semibold
- Heading (Section Titles): text-lg font-medium
- Body (Messages): text-base font-normal
- Caption (Timestamps, Meta): text-sm font-normal
- Small (Badges, Prefixes): text-xs font-medium uppercase tracking-wide

**Role Prefix Styling**:
- Owner: text-xs font-bold uppercase tracking-wider with red tint
- Co-Owner: text-xs font-bold uppercase tracking-wider with cyan tint
- Format: `(ROLE) Username` displayed inline

---

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, and 16 for consistency
- Compact spacing: p-2, gap-2 (inline elements)
- Standard spacing: p-4, gap-4 (cards, list items)
- Section spacing: p-8, gap-8 (major sections)

**Grid Structure**:
- 3-column layout for main app: Sidebar (16rem) | Chat Area (flex-1) | User Panel (18rem, collapsible)
- Mobile: Single column stack with drawer navigation

---

## Component Library

### Authentication Components
- **Login/Register Forms**: Centered card (max-w-md) with dark surface, white text inputs with subtle borders
- **Input Fields**: Rounded-lg with border-2, focus:ring-2 for accessibility
- **Submit Buttons**: Full-width, rounded-lg, bg-primary with hover states

### Chat Interface
- **Message Bubble**: Flex row with avatar (if implemented), role prefix, username, and message content
  - Padding: p-3, hover:bg-surface-elevated
  - Role prefix appears before username, colored appropriately
  - Timestamp: text-xs text-secondary, aligned right
  
- **Message Input**: Fixed bottom bar, p-4 with rounded-lg input field and send button
  - Multi-line support with max-height
  - Send button: Icon-only or text, primary color

### Room Management
- **Room List Sidebar**: Scrollable list with each room as clickable card
  - Active room: bg-surface-elevated with border-l-4 in primary color
  - Room name: font-medium, lock icon if password-protected
  - Member count: text-sm text-secondary

- **Create Room Modal**: Centered overlay with dark surface
  - Room name input, password input (optional toggle)
  - Clear "Create" and "Cancel" buttons

- **Room Settings Panel** (Creator only): Dropdown menu with options
  - Keep/Delete history toggle on exit
  - Kick user button
  - Ban user button
  - Close room button (Owner only)

### Admin Interface
- **Admin Panel**: Accessible via dedicated button for Owner/Co-Owner
  - Tabs for: Active Rooms, Reports, User Management, Suspensions
  - Table layout for data display (users, reports)
  - Action buttons: Colored based on severity (ban=red, suspend=amber, dismiss=gray)

- **Report Card**: Surface-elevated card with:
  - Reporter username + role prefix
  - Reported user + role prefix
  - Message/reason
  - Timestamp
  - Actions: Review, Dismiss, Take Action (ban/suspend dropdown)

- **User Management Table**: 
  - Columns: Username (with role prefix), Join Date, Status, Actions
  - Inline action dropdowns: Assign Co-Owner, Ban, Suspend, View Activity

### Navigation
- **Top Bar**: Fixed, bg-surface, shadow-md
  - App logo/title (left)
  - Active room name (center)
  - User menu dropdown (right) with username + role prefix display
  - Notification bell icon for reports (Owner/Co-Owner only, red badge on new reports)

- **User Menu Dropdown**: 
  - Profile option
  - Admin Panel (if Owner/Co-Owner)
  - Logout

### Visual Indicators
- **Role Badges**: Small pills with background matching role color (20% opacity) and text in full color
- **Online Status**: Small green dot next to usernames in user lists
- **Typing Indicator**: Animated dots below message input when others are typing
- **Unread Messages**: Badge count on room list items

---

## Interaction Patterns

### Real-Time Updates
- Smooth message append animation (fade-in from bottom)
- User join/leave system messages in muted text-secondary
- Instant role prefix updates when roles are assigned

### Modals & Overlays
- Semi-transparent backdrop (bg-black/60)
- Modal: max-w-lg, centered, rounded-xl, shadow-2xl
- Close via X button or outside click

### Confirmation Dialogs
- For destructive actions (ban, kick, delete): Show modal with clear warning
- Two-button layout: Danger action (red) and Cancel (gray)

---

## Responsive Behavior

**Desktop (lg+)**: Full 3-column layout
**Tablet (md)**: 2-column (sidebar + chat, user panel as drawer)
**Mobile (base)**: Single column, hamburger menu for sidebar, bottom sheet for user panel

---

## Images

This application does not require hero images or marketing visuals. All imagery is user-generated (avatars) or icon-based.

**Avatar Strategy**: 
- Use placeholder initials in colored circles for users without avatars
- Circle avatars: w-8 h-8 for message bubbles, w-10 h-10 for user lists
- Owner avatar border: 2px red ring, Co-Owner: 2px cyan ring

---

## Accessibility & Performance

- Maintain WCAG AA contrast ratios (white text on dark backgrounds)
- Keyboard navigation for all interactive elements
- Screen reader labels for icon-only buttons
- Focus indicators: ring-2 ring-primary on all focusable elements
- Lazy load message history as user scrolls up
- Debounce typing indicators to reduce WebSocket traffic