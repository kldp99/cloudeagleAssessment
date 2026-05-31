# Advanced Editable Data Table

A high-performance editable data table built with React, Vite, TypeScript, Redux Toolkit, TanStack Table, and TanStack Virtual. The application supports inline editing, virtual scrolling for large datasets, sorting, filtering, CSV export, and unsaved change tracking.

---

## Features

### Core Features

* Inline editing for text and numeric fields
* Save, Cancel, and Undo actions per row
* Global search/filtering
* Multi-column sorting
* CSV export functionality
* Unsaved changes tracking
* Warning prompt before leaving the page with unsaved changes

### Performance Features

* Virtual scrolling using TanStack Virtual
* Optimized rendering for 10,000+ records
* Memoized column definitions
* Redux Toolkit state management

### UI/UX

* Responsive layout
* Sticky table header
* Compact and accessible interface
* Material UI components

---

## Tech Stack

* React 19
* Vite
* TypeScript
* Redux Toolkit
* TanStack Table
* TanStack Virtual
* Material UI
* PapaParse

---

## Setup Instructions

### 1. Clone Repository

```bash
git clone <repository-url>
cd editable-table
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

### 4. Build Production Version

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```text
src/
├── app/
│   └── store.ts
│
├── components/
│   ├── EditableCell.tsx
│   ├── EditableTable.tsx
│   ├── RowActions.tsx
│   ├── TableToolbar.tsx
│   └── UnsavedChangesPrompt.tsx
│
├── features/
│   └── table/
│       └── tableSlice.ts
│
├── hooks/
│   ├── useAppDispatch.ts
│   └── useAppSelector.ts
│
├── types/
│   └── employee.ts
│
├── utils/
│   ├── exportCSV.ts
│   └── generateData.ts
│
├── App.tsx
└── main.tsx
```

---

## Approach & Decisions Taken

### 1. State Management

Redux Toolkit was used to manage table data and row edit states.

Reasons:

* Predictable state updates
* Centralized data management
* Easy tracking of unsaved changes
* Scalable architecture for larger applications

---

### 2. Virtual Scrolling

TanStack Virtual was used to render only visible rows instead of rendering all records.

Benefits:

* Handles datasets with 10,000+ rows efficiently
* Reduces DOM nodes significantly
* Improves scrolling performance
* Minimizes memory usage

---

### 3. Table Management

TanStack Table was selected because it provides:

* Sorting
* Filtering
* Flexible column definitions
* High performance
* Excellent integration with virtualization

---

### 4. Unsaved Change Tracking

A dirty-row tracking approach was implemented.

Instead of a single boolean flag:

```typescript
unsavedChanges: boolean
```

the application tracks row IDs:

```typescript
unsavedChanges: {
  [rowId]: true
}
```

Benefits:

* Supports multiple edited rows
* More accurate change detection
* Enables displaying affected row IDs to users

---

### 5. CSV Export

CSV export uses PapaParse.

Behavior:

* If a search/filter is active, only filtered records are exported.
* Without filters, all records are exported.

This matches common user expectations in data management systems.

---

### 6. Editable Row Design

Each row supports:

* Save
* Cancel
* Undo

This approach provides better control over modifications and improves user experience when editing large datasets.

---

## Performance Considerations

### Rendering Optimization

* Virtualized row rendering
* Memoized column definitions using useMemo
* Efficient Redux state updates

### Large Dataset Handling

The table was tested with datasets containing more than 10,000 records while maintaining smooth scrolling and responsive interactions.

---

## Known Limitations

### 1. Client-Side Data Only

The application currently uses local/generated data.

In a production environment, data would typically be fetched from an API and persisted to a backend service.

---

### 2. Global Search

Current implementation uses global filtering.

For larger enterprise applications, column-specific filters and server-side filtering may provide better performance.

---

### 3. Virtualized Layout

Virtual scrolling is optimized for performance but requires fixed row heights for best accuracy.

Dynamic row heights would require additional measurement logic.

---

### 4. No Backend Persistence

Save actions update application state only.

Changes are not persisted after a full page refresh.

---

## Future Improvements

* Server-side pagination
* API integration
* Column-specific filters
* Bulk row actions
* Row selection support
* Dark mode support
* Unit and integration testing
* Role-based permissions
* Real-time synchronization

---

## Author

Frontend Technical Assessment Submission

Built using React, TypeScript, Redux Toolkit, TanStack Table, and TanStack Virtual.
