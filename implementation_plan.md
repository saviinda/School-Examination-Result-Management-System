# 7-Day Implementation Plan: School Examination & Result Management System

A highly secure, full-stack, and visually premium academic management application designed for schools. This system comprises a **separate public-facing website** for students, parents, and visitors, and a **separate admin dashboard** for administrators and teachers, both sharing a centralized MongoDB database.

---

## Workspace Configuration
- **Working Folder:** `G:\Codezela\School management`
- **Architecture:** Two separate Next.js applications (`website` and `admin`) connecting to a single shared MongoDB database.

---

## 7-Day Implementation Schedule

### Day 1: Project Setup, Monorepo Architecture & Database Schema Design
- **Objective:** Configure workspace directories, initialize two distinct Next.js applications, and establish Mongoose MongoDB schemas.
- **Tasks:**
  - Create directory structure under `G:\Codezela\School management`.
  - Establish base file configurations (`package.json`, `tailwind.config.js`, `postcss.config.js`) for both `website` and `admin`.
  - Design database connection helper and shared database models.

### Day 2: Authentication & Shared API Foundations
- **Objective:** Secure the admin platform with JWT authentication and set up backend validation.
- **Tasks:**
  - Build cryptographic utilities (password hashing and verification, JWT sign and verify).
  - Create admin authentication API routes (`/api/auth/login`, `/api/auth/logout`).
  - Implement request validation schemas using Zod for students, subjects, exams, and marks.

### Day 3: Admin Panel Core - Dashboard & Student/Subject CRUD
- **Objective:** Build the control center and core directory structures for student and subject records.
- **Tasks:**
  - Create standard Admin Sidebar and Header with dynamic session state.
  - Build Admin Dashboard Homepage displaying key metric widgets (total students, total subjects, active exams, pending messages).
  - Implement Student Management screen (CRUD operations).
  - Implement Subject Management screen (CRUD operations).

### Day 4: Admin Panel Advanced - Exam Scheduling, Marks Entry & Result Generation
- **Objective:** Implement full academic schedules, score input registers, and automated grading systems.
- **Tasks:**
  - Implement Exam Management screen (creating and scheduling exams).
  - Implement Marks Registry screen (grade-book layout with input fields for marks per student).
  - Code the Grade Calculation Engine (conversions to GPA and letter grades).
  - Implement Contact Message viewer.

### Day 5: Public Website Development - Landing Pages, Subjects & Exams
- **Objective:** Craft a stunning, responsive, and SEO-optimized public portal for student, parent, and visitor navigation.
- **Tasks:**
  - Create Website Core Layout (Header, mobile-friendly Navbar, Footer).
  - Develop Home Page showing academic highlights.
  - Develop About Page explaining the exam system purpose and vision.
  - Develop Subjects Page with class-filtered curriculum grid.
  - Develop Exams Page showing timetables.

### Day 6: Public Website Development - Results, Performance Analytics & Contact Forms
- **Objective:** Deliver interactive academic result sheets, analytics, and contact submissions.
- **Tasks:**
  - Develop Results Portal allowing lookup via Roll Number / Student ID.
  - Generate elegant, printable digital report cards showing marks, grades, GPA, and remarks.
  - Develop Student Performance Page featuring analytical visual charts.
  - Develop Contact Page with fully validated submit actions.

### Day 7: Integration, Verification, Fine-Tuning & Documentation
- **Objective:** Run thorough testing, refine transitions/styling, and compile README documentation.
- **Tasks:**
  - Perform full end-to-end integration tests (creating student -> exam -> scoring -> viewing results on website).
  - Audit responsive designs across mobile, tablet, and desktop viewports.
  - Create full README.md guide with environment setups, database seeding instructions, and run scripts.
