# Feature 08 - Spring Boot REST API Integration (UC9)

## Overview
Connects the React Employee Payroll frontend to the Spring Boot Employee Payroll REST backend while preserving JSON Server support through environment-based switching.

## Integrated REST Endpoints (`src/services/employee-service.js`)
Default Spring Boot Base URL: `http://localhost:8080/employeepayrollservice`

| Operation | Method | Spring Boot Endpoint |
| :--- | :--- | :--- |
| Fetch All Employees | `GET` | `/employeepayrollservice/` |
| Fetch Employee by ID | `GET` | `/employeepayrollservice/get/{id}` |
| Create Employee | `POST` | `/employeepayrollservice/create` |
| Update Employee | `PUT` | `/employeepayrollservice/update/{id}` |
| Delete Employee | `DELETE` | `/employeepayrollservice/delete/{id}` |

## Key Implementation Details
- **DTO Conversion**: `mapToSpringBootDto()` translates React form fields into the backend `EmployeePayrollDTO` schema (`name`, `salary`, `gender`, `startDate`, `note`, `profilePic`, `departments`).
- **Response Normalization**: `extractPayload()` and `mapFromBackendRecord()` unwrap Spring Boot `ResponseDTO` (`{ message, data }`) and normalize IDs and field names for `Home` and `PayrollForm`.
- **Backend Mode Switching**: Copy `.env.example` to `.env` to toggle between `VITE_API_MODE=spring-boot` and `VITE_API_MODE=json-server`.
- **CORS Setup**: Ensure the Spring Boot controller permits `http://localhost:5173` via `@CrossOrigin`.
