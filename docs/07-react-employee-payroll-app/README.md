# Feature 07 - Employee Payroll React Application (UC1 - UC8)

## Overview
A full Client-Server Employee Payroll application built with React Router, Axios, SCSS, and JSON Server (`db.json`).

## Use Cases Covered
- **UC1**: Multi-route setup (`/` and `/home`, `/payroll-form`, `/payroll-form/:id`, `/helloworld`).
- **UC2**: `PayrollForm` (`payroll-form.jsx`, `payroll-form.scss`) with avatar selector, gender radio buttons, department checkboxes, salary, start date dropdowns, notes, and client-side validation.
- **UC3**: Form submission wired to `EmployeeService.addEmployee()`.
- **UC4**: Reusable `AxiosService` wrapper and `config.js` pointing to JSON Server (`http://localhost:3001/`).
- **UC5**: Inline success and error status banners reacting to HTTP responses.
- **UC6**: `Home` dashboard and `Display` table displaying all employees, live count badge, real-time search filter, and `+ Add User` navigation.
- **UC7**: Edit existing employees via `/payroll-form/:id` and `PUT /employee/:id`.
- **UC8**: Remove employee records via `DELETE /employee/:id` directly from the dashboard table.

## Running Locally
```bash
# Terminal 1: Start JSON Server backend on port 3001
npm run server

# Terminal 2: Start Vite dev server
npm run dev
```
