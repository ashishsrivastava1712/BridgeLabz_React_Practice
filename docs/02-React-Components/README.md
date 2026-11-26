# Feature 02 - React Components

## 1. Overview
This feature decomposes the Student Management UI into focused, reusable components and demonstrates both functional and class component patterns.

### Key Concepts Practiced
- Functional components vs Class components (`Component` + `render()`)
- PascalCase component naming conventions
- Default exports (`Header`, `Footer`, `StudentDetails`, `WelcomeMessage`) vs Named exports (`StudentCard`)
- Nested components and parent-child composition
- Rendering lists with stable `key` attributes

## 2. Component Hierarchy
```text
App
 ├── Header
 ├── WelcomeMessage (Class Component)
 ├── StudentDetails
 │    └── StudentCard (Rendered per student record)
 └── Footer
```

## 3. Why Component Composition Matters
Splitting layout and data presentation into small components keeps each file single-purpose, makes `StudentCard` reusable across screens, and simplifies debugging and testing.

## 4. Key Prop in Lists
When mapping over `studentRecords`, each `<StudentCard key={record.id} ... />` receives a unique identifier so React can reconcile list updates accurately.

## 5. Verification
```bash
npm run dev
npm run build
```
