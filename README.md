# Angular Practice — Calculator App

A simple Angular calculator that performs **addition**, **subtraction**, **multiplication**, and **division**, built as part of the Angular practice exercises.

## Features

- Add, subtract, multiply, and divide two numbers
- Input validation (both fields required)
- Graceful handling of division by zero
- Reset button to clear the form
- Standalone Angular components (no NgModules)
- Unit tests for both the calculator logic (service) and the UI (component)

## Project Structure

```
src/app/
├── core/
│   └── services/
│       ├── calculator.service.ts       # Arithmetic logic
│       └── calculator.service.spec.ts  # Service unit tests
├── features/
│   └── calculator/
│       ├── calculator.component.ts     # Component logic
│       ├── calculator.component.html   # Template
│       ├── calculator.component.css    # Styles
│       └── calculator.component.spec.ts# Component unit tests
├── app.component.ts                    # Root component, hosts <app-calculator>
└── app.component.html
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node.js)
- Angular CLI (optional globally, or use `npx`):
  ```bash
  npm install -g @angular/cli
  ```

## How to Run

1. Clone the repo and switch to the `practice` branch:
   ```bash
   git clone <repo-url>
   cd angular-practice
   git checkout practice
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   # or: ng serve
   ```

4. Open your browser at http://localhost:4200 — the calculator will load automatically.

## Running Tests

```bash
npm test
# or: ng test
```

This runs the Karma/Jasmine unit tests for both `CalculatorService` and `CalculatorComponent` in a Chrome browser window.

## Building for Production

```bash
npm run build
```

The compiled output is written to `dist/angular-practice`.

## Usage

1. Enter a first number.
2. Select an operation (Addition, Subtraction, Multiplication, Division).
3. Enter a second number.
4. Click **Calculate** to see the result, or **Reset** to start over.
5. Dividing by zero shows a friendly error message instead of crashing.

