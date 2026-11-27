# Feature 04 - React Conditional Rendering

## 1. Overview
This feature demonstrates how React renders different UI states dynamically using JavaScript conditionals combined with `useState`.

## 2. Patterns Demonstrated
| Pattern | Where Used | Purpose |
| :--- | :--- | :--- |
| Ternary Operator (`? :`) | `App.jsx`, `Dashboard.jsx` | Switch between `Login` and `Dashboard`, and toggle role permissions text |
| Early Return (`if`) | `StudentList.jsx`, `AccessMessage.jsx` | Render an empty-state or restricted view immediately |
| Element Variables | `Dashboard.jsx` | Assign role-specific heading JSX before returning |
| Logical AND (`&&`) | `StudentList.jsx` | Display total student count only when records exist |
| Logical NOT (`!`) | `Dashboard.jsx` | Show empty-list notice when `students.length` is zero |
| Fallbacks (`||` and `??`) | `StudentCard.jsx`, `StudentProfile.jsx` | Handle missing text vs `0` / `null` numeric values safely |

## 3. Application States Covered
- **Authentication state**: Toggle between `Login` and authenticated workspace.
- **Role-based rendering**: Switch dynamically between `student` and `admin` roles.
- **Loading state**: Display `Loading` view while data is simulated as loading.
- **Error state**: Render `ErrorMessage` fallback banner on failure.
- **Empty state**: Clear and restore student records to verify empty-list handling.

## 4. Verification
```bash
npm run dev
npm run build
```
