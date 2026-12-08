# BridgeLabz React Practice

**Author:** Ashish Srivastava

A structured **Vite + React** learning and project repository covering React fundamentals, component architecture, state and conditional rendering, data/event binding, routing, and the Client-Server **Employee Payroll Application** with Axios and JSON Server.

> **Branching Convention:** The `main` branch intentionally holds only this `README.md` documenting the repository. All implementation work is developed on individual `feature/*` branches and integrated into `develop` via `--no-ff` merges.

---

## Git Workflow

1. Create a feature branch from `develop`: `git switch -c feature/<feature-name>`
2. Implement the module and verify with `npm run build`
3. Commit using the standard format: `[Ashish] - <work description>`
4. Push the feature branch: `git push -u origin feature/<feature-name>`
5. Merge into `develop` preserving history: `git merge --no-ff feature/<feature-name> -m "[Ashish] - Merge feature/<feature-name> into develop"`
6. Push `develop`: `git push -u origin develop`

---

## Implemented Features (`develop`)

| Feature Branch | Summary |
| :--- | :--- |
| `feature/01-react-getting-started` | Vite + React setup, JSX fundamentals, non-reactive local variables vs state, and `useEffect` lifecycle demo. |
| `feature/02-react-components` | Functional and class components, default vs named exports, and reusable card composition. |
| `feature/03-react-props-and-state` | Parent-to-child props, destructuring defaults, callback props, and `useState` state updates. |
| `feature/04-react-conditional-rendering` | Conditional rendering with ternary, early returns, logical operators, role dashboard, loading, error, and empty states. |
| `feature/06-react-helloworld-binding-routing` | **HelloWorld React App (UC1-UC9)**: One-way interpolation, image property binding, click event navigation, controlled input binding, regex validation (`^[A-Z][a-zA-Z\s]{2,}$`), BridgeLabz theme styling, and React Router setup. |
| `feature/07-react-employee-payroll-app` | **Employee Payroll App (UC1-UC8)**: Full CRUD Client-Server app featuring `PayrollForm` (create/edit), `Home` dashboard (search filter & count badge), `Display` table, `Toolbar`, `AxiosService`, `EmployeeService`, SCSS styling, and JSON Server (`db.json`). |

---

## Local Setup (from `develop`)

```bash
git switch develop
npm install

# Terminal 1: Start JSON Server on port 3001
npm run server

# Terminal 2: Start Vite React dev server
npm run dev
```

### Available Routes
- `/` and `/home` - Employee Payroll Dashboard
- `/payroll-form` and `/payroll-form/:id` - Add / Edit Employee Payroll Form
- `/helloworld` - BridgeLabz HelloWorld App (UC1-UC9)
