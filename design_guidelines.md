# Design Guidelines: Unified Notes & Bookmarks Application

## Design Approach
**Reference-Based + Material Design System Hybrid**
Drawing inspiration from Google Keep's card-based interface, Notion's organizational hierarchy, and Apple Notes' clean typography. Using Material Design principles for consistent interaction patterns while customizing for unique features.

## Core Design Principles
1. **Information Density with Breathing Room**: Maximize content visibility while maintaining visual comfort
2. **Rapid Access**: All primary actions accessible within 2 clicks
3. **Visual Hierarchy through Layout**: Use position and size over color to organize content
4. **Consistent Interaction Patterns**: Similar actions work the same across notes, folders, and bookmarks

## Typography System
- **Primary Font**: Inter (Google Fonts) - weights 400, 500, 600
- **Monospace Font**: JetBrains Mono - for code snippets/URLs
- **Scale**: text-xs (labels), text-sm (metadata), text-base (body), text-lg (note titles), text-xl (section headers), text-2xl (page titles)
- **Line Height**: leading-relaxed for body text, leading-tight for titles

## Layout & Spacing System
**Core Tailwind Units**: 2, 4, 6, 8, 12, 16 (as in p-2, m-4, gap-6, h-8, etc.)
- **Component Padding**: p-4 for cards, p-6 for containers, p-8 for main content areas
- **Gaps**: gap-4 for card grids, gap-6 for section spacing, gap-2 for inline elements
- **Margins**: mb-6 between sections, mb-4 between related elements

## Application Structure

### Main Layout
**Three-Panel Layout** (responsive collapse to single panel on mobile):
1. **Left Sidebar** (w-64): Folders, tags, filters - sticky navigation
2. **Main Content** (flex-1): Note/bookmark grid or list view
3. **Right Panel** (w-80, collapsible): Note editor/details when item selected

### Navigation Hierarchy
**Sidebar Structure**:
- Quick Actions (New Note, New Bookmark) - prominent at top
- Pinned Items section
- Folders tree (expandable/collapsible with indent pl-4 per level)
- Tags list (inline pills with counts)
- Filters (Archived, Locked, Recent)
- Settings/Profile at bottom

## Component Library

### Note Cards
**Masonry Grid Layout** (like Google Keep):
- Varying heights based on content
- Min width: 240px, max width: 300px
- Rounded corners: rounded-lg
- Padding: p-4
- Header: Note title (text-lg font-medium) + pin/lock icons
- Body: Rich text preview (line-clamp-4)
- Footer: Tags (small pills) + timestamp (text-xs)
- Hover state: Slight elevation with shadow-md

### Bookmark Cards
**Compact Card Style**:
- Fixed height: h-32
- Favicon + title + domain
- Preview snippet (2 lines)
- Folder breadcrumb
- Save date

### Folder Tree
- Folder icon + name + item count
- Nested indentation: pl-4 increments
- Expand/collapse chevron icons
- Lock icon indicator if folder is locked
- Drag handle for reordering

### Rich Text Editor
**Toolbar** (sticky when scrolling):
- Icon buttons in groups: formatting, lists, links, media
- Spacing: gap-2 between icons, gap-4 between groups
- Height: h-12

**Editor Area**:
- Max-width: max-w-3xl for optimal reading
- Padding: p-6
- Focus ring on container

### Filter Bar
**Horizontal pills above content grid**:
- Active filters as dismissible pills
- Dropdown menus for: Tags, Folders, Date Range, Type (Note/Bookmark)
- Search input: w-full md:w-96

### Lock Modal
**Centered overlay**:
- Width: max-w-md
- Password input with show/unlock toggle
- "Lock by: This item / Current folder / Selected tags" radio options
- Primary action button

### Sticky Notes (Floating)
**Draggable cards**:
- Positioned absolute with custom x/y
- Smaller than regular cards: w-48
- Header with drag handle + minimize/close
- Transparent overlay when minimized

## Icon System
**Use Heroicons** (outline for inactive, solid for active states)
- Navigation: Folder, Tag, Archive, Lock, Pin icons
- Actions: Plus, Edit, Trash, Search, Filter icons  
- UI: ChevronDown, X, Check, Eye icons
- Size: w-5 h-5 for inline, w-6 h-6 for buttons

## Interactive States
- **Hover**: Subtle background shift, shadow increase
- **Active/Selected**: Border treatment or background fill
- **Disabled**: Reduced opacity (opacity-50)
- **Focus**: Ring with offset (ring-2 ring-offset-2)

## Responsive Behavior
- **Desktop (lg:)**: Three-panel layout, masonry grid (3-4 columns)
- **Tablet (md:)**: Two-panel (sidebar + content), 2-column grid
- **Mobile**: Single panel, stack to single column, hamburger menu for navigation

## Animations
**Minimal, purposeful only**:
- Folder expand/collapse: transition-all duration-200
- Card hover: transition-shadow duration-150
- Modal enter/exit: fade + scale (duration-200)
- No scroll animations or parallax effects

## Images
No hero images needed (productivity application). Only user-generated content images within notes/bookmarks appear inline within the rich text editor or as bookmark preview thumbnails.