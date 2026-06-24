# EPE Dynamic Form Assessment

A React + TypeScript application that dynamically renders asset forms based on a configuration-driven approach.

## Features

- Dynamic asset selection
- Dynamic form rendering from configuration
- React Hook Form integration
- Zod validation schemas
- Material UI interface
- Success notifications
- Unit tests with Vitest and React Testing Library

## Supported Assets

### Transformer

Fields:
- KVA Rating
- Cooling Type

### Section

Fields:
- Grounded Neutral
- Conductor Type

### Breaker

No fields were specified in the requirements. A valid submission can be performed with the asset selection only.

## Validation

Validation rules are implemented using Zod schemas and are specific to each asset type.

Examples:

- Transformer
  - KVA Rating must be a positive number
  - Cooling Type is required

- Section
  - Conductor Type must contain at least 3 characters

## Technology Stack

- React
- TypeScript
- Material UI
- React Hook Form
- Zod
- Vitest
- React Testing Library
- Vite

## Installation

```bash
npm install
```

## Running the Application

```bash
npm run dev
```

Application will be available at:

```txt
http://localhost:5173
```

## Running Tests

```bash
npm run test
```

Interactive test runner:

```bash
npm run test:ui
```

Coverage report:

```bash
npm run test:coverage
```

## Project Structure

```txt
src/
├── components/
│   ├── dynamicFields/
│   └── epeForm/
├── schemas/
├── styles/
├── test/
├── types/
└── views/
```

## Assumptions

- Breaker-specific fields were not provided in the assessment requirements, therefore the Breaker asset uses an empty schema and can be submitted without additional inputs.
- Validation messages are displayed inline for all supported field types.
- After a successful submission:
  - Form values are cleared
  - Asset selection is reset
  - A success notification is displayed

## Author

Assessment completed by Antonio Salinas