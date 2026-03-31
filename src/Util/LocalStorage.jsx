const employees = [
  {
    "id": 1,
    "firstName": "Arjun",
    "email": "employee1@example.com",
    "password": "123",
    "taskCounts": { "active": 2, "newTask": 1, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Update website layout",
        "taskDescription": "Ensure the new modern design layout is applied across all pages.",
        "taskDate": "2026-04-02",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix authentication bug",
        "taskDescription": "Resolve the issue preventing users from logging in on mobile devices.",
        "taskDate": "2026-03-25",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Database optimization",
        "taskDescription": "Optimize the queries for the dashboard to reduce load times.",
        "taskDate": "2026-04-05",
        "category": "Database"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Sneha",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 0, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Client presentation",
        "taskDescription": "Prepare the slides for the Q2 roadmap presentation.",
        "taskDate": "2026-04-03",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Market research",
        "taskDescription": "Compile a report on competitor pricing strategies.",
        "taskDate": "2026-03-28",
        "category": "Research"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Ravi",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Update API documentation",
        "taskDescription": "Reflect the latest endpoints in the developer portal.",
        "taskDate": "2026-04-10",
        "category": "Documentation"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Server maintenance",
        "taskDescription": "Perform routine server patching and reboot.",
        "taskDate": "2026-03-20",
        "category": "IT Operations"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Integrate third-party API",
        "taskDescription": "Connect the payment gateway for sandbox testing.",
        "taskDate": "2026-03-29",
        "category": "Development"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Priya",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": { "active": 0, "newTask": 1, "completed": 0, "failed": 0 },
    "tasks": [
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write blog post",
        "taskDescription": "Draft a post regarding upcoming platform features.",
        "taskDate": "2026-04-06",
        "category": "Content"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Karan",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 0, "completed": 0, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Social media campaign",
        "taskDescription": "Launch and monitor the brand awareness campaign.",
        "taskDate": "2026-04-15",
        "category": "Marketing"
      }
    ]
  }
];

const admin = [{
  "id": 1,
  "firstName": "Admin",
  "email": "admin@example.com",
  "password": "123"
}];

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'));
  const admin = JSON.parse(localStorage.getItem('admin'));
  return { employees, admin };
}