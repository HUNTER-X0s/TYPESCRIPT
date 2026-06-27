# 📘 TypeScript 

Welcome to my **TypeScript Study Repository**! I created this project as a comprehensive learning resource while mastering TypeScript. 

This repository serves a dual purpose:
1. **For Recruiters & Developers:** A showcase of my understanding of TypeScript concepts, from basic types to advanced patterns.
2. **For Students & Learners:** A practical, code-heavy guide to help you learn TypeScript by example.

---

## 🌟 What's Inside?

The `src/` directory contains various TypeScript files, each dedicated to a specific topic. You can explore them to see real-world syntax and use cases.

### 📚 Topics Covered

- **The Basics:** `basic.ts`, `typesinTS.ts`, `moreTypes.ts` - Core TypeScript syntax and primitive types.
- **Functions & Objects:** `functionTS.ts`, `objectTS.ts` - Typing functions, parameters, return types, and object structures.
- **Advanced Types:** 
  - `union_&_any.ts` - Working with Union types and the `any` escape hatch.
  - `ArrayEnum.ts` - Strongly typed arrays and enumerations.
- **Interfaces:** `interfaceTs.ts`, `interface_in_detail.ts` - Defining contracts for objects and classes.
- **Type Narrowing:** `typeNarrowing.ts` - Techniques for refining types (type guards, `typeof`, `instanceof`).
- **Object-Oriented Programming (OOP):** `oop.ts` - Classes, modifiers (public/private/protected), getters/setters, and inheritance.
- **Generics:** `Generics.ts` - Creating reusable, type-safe components.
- **API & Web Requests:** `WebReq.ts`, `fetchReq.ts` - Fetching data and typing API responses.

---

## 🚀 Getting Started

If you want to run this code locally and experiment, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your system.

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd TypeScript
```

### 2. Install Dependencies
This project uses a project-wise TypeScript installation to ensure version consistency.
```bash
npm install
```

### 3. Compile and Run
You can compile the TypeScript files into JavaScript and run them.

To compile the TypeScript code (outputs to the `dist/` folder):
```bash
npm run dev
```

To run the compiled JavaScript:
```bash
npm start
```

Alternatively, you can run a specific file directly without manual compilation using `ts-node`:
```bash
npx ts-node src/index.ts
```

---

## 🛠 Project Architecture

```text
TypeScript/
|-- src/                      # Source code (TypeScript files)
|   |-- ArrayEnum.ts
|   |-- Generics.ts
|   |-- WebReq.ts
|   |-- basic.ts
|   |-- fetchReq.ts
|   |-- functionTS.ts
|   |-- index.ts
|   |-- interfaceTs.ts
|   |-- interface_in_detail.ts
|   |-- moreTypes.ts
|   |-- objectTS.ts
|   |-- oop.ts
|   |-- typeNarrowing.ts
|   |-- typesinTS.ts
|   `-- union_&_any.ts
|-- dist/                     # Compiled JavaScript files (generated)
|-- package.json              # Project dependencies and scripts
|-- tsconfig.json             # TypeScript compiler configuration
`-- README.md                 # You are here!
```

---

## 💡 Global vs. Project-Wise Installation

Understanding how to install TypeScript is crucial for your development workflow.

### 🌍 Global Installation
**Command:** `npm install -g typescript`
- **Best for:** Quick experiments, learning, or compiling standalone scripts from anywhere on your computer.
- **Drawback:** Can cause "it works on my machine" bugs if your team uses different TypeScript versions.

### 📁 Project-Wise Installation (Used Here)
**Command:** `npm install --save-dev typescript`
- **Best for:** Real-world applications and team collaboration.
- **Advantage:** TypeScript is saved in `package.json` (`devDependencies`). Anyone cloning the project uses the exact same compiler version. You run the local compiler using `npx tsc`.

---

## 🤝 Contributing & Feedback
If you're a student learning TypeScript and have questions, or if you're a recruiter reviewing my code, feel free to reach out. 

Happy Coding! 🚀
