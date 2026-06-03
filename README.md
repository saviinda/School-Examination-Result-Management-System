# School Examination & Result Management System

A high-performance, full-stack school management suite built using **Next.js** for both the public-facing portals and the private administration console, integrated with **MongoDB** and secured using **JWT / bcryptjs session authorization**.

---

## 📂 Project Architecture

The suite is divided into two decoupled applications sharing a centralized database:

```
school-management-system/
├── admin/                     # Admin Portal Console (Next.js - Port 3001)
│   ├── src/
│   │   ├── components/        # Layout, Sidebar, session guardians
│   │   ├── models/            # Admin shared Mongoose models
│   │   ├── pages/
│   │   │   ├── api/           # Auth credentials & Student/Subject/Exam/Score CRUDs
│   │   │   └── dashboard/     # Control panels for registry modules
│   │   └── utils/             # Database connection, JWT helper
│   ├── tailwind.config.js
│   └── package.json
│
├── website/                   # Public Academic Website (Next.js - Port 3000)
│   ├── src/
│   │   ├── components/        # Glassmorphic header, interactive footer
│   │   ├── models/            # Public shared Mongoose models
│   │   ├── pages/
│   │   │   ├── api/           # Result query and contact submissions
│   │   │   ├── index.js       # Home with stats & modules
│   │   │   ├── about.js       # Core vision and guidelines
│   │   │   ├── subjects.js    # Filterable course catalogs
│   │   │   ├── exams.js       # Academic timetable schedules
│   │   │   ├── results.js     # Student report card lookups & printing
│   │   │   └── performance.js # Progress charts (Recharts)
│   │   └── utils/             # DB connection helpers
│   ├── tailwind.config.js
│   └── package.json
```

---

## ⚡ 7-Day Execution Blueprint

To successfully launch and integrate this project, proceed through the following systematic phases:

### **Day 1: Environment & Dependency Setup**
1. Ensure Node.js (v18+) and MongoDB are installed on your host system.
2. In separate terminals, navigate to the `website` and `admin` folders:
   ```bash
   cd website
   npm install

   cd ../admin
   npm install
   ```
3. Create `.env.local` files in both directories containing the standard database connection:
   ```env
   MONGODB_URI=mongodb://localhost:27017/school_management
   JWT_SECRET=SUPER_SECRET_ACADEMY_KEY_2026
   ```

### **Day 2: Database Initialization & Seeding**
1. Run the admin portal to trigger auto-seeding of the initial admin user:
   ```bash
   cd admin
   npm run dev
   ```
2. Navigate to `http://localhost:3001` in your browser. The API will check if `AdminUser` collection is empty and seed the default user:
   - **ID:** `admin@apexacademy.com`
   - **Password:** `admin123`

### **Day 3: Populating Core Registries (Students & Subjects)**
1. Authenticate at `http://localhost:3001` with the default admin credentials.
2. Go to **Student Registry** to register your students (or inspect the mock cards).
3. Go to **Subject Catalog** to add core educational courses (like Mathematics, Physics, Chemistry).

### **Day 4: Organizing Timetables & Exam Schedules**
1. Open the **Exams Timetable** page in the Admin Console.
2. Schedule a new exam (e.g., *Midterm Theory Evaluation*), link it to an existing subject, class section (e.g., *Class 10-A*), and set the date, time, and scoring criteria.
3. Toggle the **Publish Switch** to make the schedules active.

### **Day 5: Landing Page & Public Navigation Setup**
1. Start the public website in development mode:
   ```bash
   cd website
   npm run dev
   ```
2. View the portal at `http://localhost:3000`. Navigate through the **Home**, **About**, **Subjects**, and **Exams** views.
3. Timetables scheduled on Day 4 and published will reflect dynamically in the public Exams view!

### **Day 6: Score Entry, Report Cards & Analytics Lookup**
1. In the Admin Panel, select **Marks & Results**.
2. Filter by *Class 10-A*, select the created exam and subject, rendering the student scorecard entries.
3. Enter scores for your students (e.g., `92/100` for Julian).
4. Click **Save Grades & Compile Results**. This calculations engine translates scores to letter grades and GPA (e.g., A+, GPA 4.0), generating their official Report Cards.
5. In the public website (`http://localhost:3000`), search using student Roll ID (e.g. `STD101`) to preview and print the completed Report Card!
6. Click **Performance Analytics** on the website to review chart distributions and historical aggregates.

### **Day 7: Contact Form & Final Audit**
1. Go to the public website **Contact Us** page.
2. Submit an inquiry form. Zod will validate parameters and save records directly to the MongoDB `Contact Messages` collection.
3. In the Admin panel, check **Messages Inbox** to read or delete inquiries, verifying cross-project alignment!

---

## 🎨 Premium Visual Elements Included
- **Glassmorphic Panels:** Blured, modern overlay headers and inputs.
- **HSL Dark Mode Theme:** Sophisticated, easy-on-the-eyes slate configurations for public and administrative users.
- **Recharts Analytics Engine:** Dynamic performance and grade-level statistics maps.
- **Print Stylesheet:** Custom CSS selectors to print and output clean digital report cards.
- **Mock Fallback Modes:** Offline-ready code blocks so everything functions perfectly right out of the box.
