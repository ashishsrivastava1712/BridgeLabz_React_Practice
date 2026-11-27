# Feature 03 - React Props and State

## 1. Overview
This feature covers unidirectional data flow in React using **Props** for parent-to-child communication and **State (`useState`)** for reactive component data.

## 2. Props (Read-Only Component Inputs)
- Props allow parent components to configure child components (`name`, `department`, `cgpa`).
- Props are read-only; children must never mutate their incoming `props` object.
- Destructuring (`function StudentCard3({ name, cgpa = 'N/A' })`) keeps code concise and supports default fallback values when a prop is `undefined`.
- Passing callback functions (`onDelete={handleRemoveStudent}`) lets child components notify parents when user actions occur.

### Supported Prop Value Types
| Type | Example |
| :--- | :--- |
| String | `name="Ashish Srivastava"` |
| Number | `cgpa={9.42}` |
| Boolean | `isActive={true}` |
| Array | `students={studentRecords}` |
| Function | `onDelete={handleRemoveStudent}` |

## 3. State with `useState`
- Unlike ordinary local variables, updating state via its setter (`setTotalCount(prev => prev + 1)`) schedules a React re-render and preserves values across renders.
- Functional updaters (`prev => prev + 1`) are preferred whenever the new state depends on the previous state, ensuring batched updates remain accurate.

## 4. Components Implemented
- `StudentCard.jsx`, `StudentCard2.jsx`, `StudentCard3.jsx` - Props, callback props, and destructured defaults
- `StudentList.jsx`, `StudentList2.jsx`, `StudentList3.jsx` - Static prop passing, callback delegation, and array mapping
- `StudentCounter.jsx` - Interactive `useState` counter
- `StudentForm.jsx` - Controlled input example

## 5. Verification
```bash
npm run dev
npm run build
```
