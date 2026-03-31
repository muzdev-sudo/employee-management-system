# Employee Management System (EMS) 🚀

A modern, highly interactive, and premium Employee Management System built with **React**, **Vite**, and **Tailwind CSS**. Designed specifically with modern UI/UX principles, featuring a stunning glassmorphism design, micro-animations, and dynamic data handling using React Context API and LocalStorage.

## 🔥 Key Features

### 🔐 Authentication & Role-Based Access
- Secure Login UI with glassmorphism aesthetics.
- Role-based routing: Dynamically renders the **Admin Dashboard** or **Employee Dashboard** based on credentials.

### 👨‍💼 Admin Dashboard
- **Create Tasks:** A fully styled form for Admins to create and assign tasks to employees with specific categories and deadlines.
- **Employee Activity Tracking:** Real-time data table tracking the status of all employees' tasks (New, Active, Completed, Failed).

### 🧑‍💻 Employee Dashboard
- **Summary Widgets:** Colorful, engaging widgets displaying a quick summary of the employee's pending and completed tasks.
- **Dynamic Task Slider:** A horizontal scrollable container holding task cards.
- **Task Interaction:** Employees can "Accept", "Complete", or "Fail" their assigned tasks, reflecting instantly on the UI.

### 🎨 Premium Design System
- Built entirely on **Tailwind CSS v4** with zero external component libraries.
- Features modern design trends: frosted glass (backdrop-blur), animated neon glowing blobs, smooth typography, and custom scrollbars.

---

## 🛠️ Tech Stack & Architecture
- **Frontend Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **State Management:** React Context API
- **Data Persistence:** LocalStorage (Mock Database logic implemented entirely on the frontend)

## 🚀 Getting Started

Follow these instructions to run the project locally on your machine.

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Navigate into the project directory:
   ```bash
   cd ems
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### 🔑 Demo Login Credentials
Since the app uses a LocalStorage mock database, use the following credentials to explore both views:

**Admin Access:**
- Email: `admin@example.com`
- Password: `123`

**Employee Access:**
- Email: `employee1@example.com` (you can try 1 to 5)
- Password: `123`
