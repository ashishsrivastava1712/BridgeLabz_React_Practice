# Feature 06 - React HelloWorld, Data Binding, Validation and Routing (UC1 - UC9)

## Overview
Implements the BridgeLabz React HelloWorld curriculum covering JSX data binding, event handlers, regex input validation, styling, and `react-router-dom` navigation.

## Use Cases Implemented
- **UC1**: Render the HelloWorld greeting (`Hello from BridgeLabz`).
- **UC2**: One-way data binding via component state interpolation (`this.state.defaultGreeting`).
- **UC3**: Property binding to render the local `BL-logo.svg` asset.
- **UC4**: Click event binding (`handleLogoClick`) opening `https://www.bridgelabz.com/` in a new tab.
- **UC5**: Controlled `<input>` with `onChange` dynamically updating the heading.
- **UC6**: Name validation regex (`^[A-Z][a-zA-Z\s]{2,}$`) with `.error-output` styling for invalid input.
- **UC7**: Complete BridgeLabz themed layout (`#00539F` background, `#FF9500` card, black border).
- **UC8 & UC9**: Isolated `HelloWorldHome` component routed at `/` and `/home` via `BrowserRouter`.

## Run Locally
```bash
npm install
npm run dev
```
