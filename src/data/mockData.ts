export interface TaskHistory {
  id: string;
  taskId: number;
  userId: string;
  userName: string;
  userAvatar: string;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  timestamp: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "TODO" | "In Progress" | "In Review" | "Done";
  priority: "Low" | "Medium" | "High" | "Critical";
  assignee: User;
  project: Project;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  labels: string[];
  comments?: number;
  history?: TaskHistory[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  lead: User;
  team: User[];
  key: string;
  color: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
}

const mockUsers: User[] = [
  { id: 1, name: "John Doe", email: "john.doe@company.com", avatar: "JD" },
  { id: 2, name: "Jane Smith", email: "jane.smith@company.com", avatar: "JS" },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@company.com",
    avatar: "MJ",
  },
  {
    id: 4,
    name: "Sarah Williams",
    email: "sarah.williams@company.com",
    avatar: "SW",
  },
];

const mockProjects: Project[] = [
  {
    id: 1,
    name: "Mobile App Development",
    description: "Building the next-generation mobile application",
    lead: mockUsers[0],
    team: mockUsers,
    key: "MAD",
    color: "#0052CC",
  },
  {
    id: 2,
    name: "Backend API",
    description: "RESTful API development for all services",
    lead: mockUsers[1],
    team: [mockUsers[1], mockUsers[2]],
    key: "API",
    color: "#36B37E",
  },
  {
    id: 3,
    name: "Design System",
    description: "Create and maintain design system components",
    lead: mockUsers[3],
    team: mockUsers,
    key: "DS",
    color: "#F87462",
  },
];

const mockTasks: Task[] = [
  {
    id: 1,
    title: "Implement user authentication",
    description:
      "Add JWT-based authentication to the API with refresh tokens and proper error handling",
    status: "In Progress",
    priority: "High",
    assignee: mockUsers[0],
    project: mockProjects[1],
    dueDate: "2026-02-15",
    createdAt: "2026-01-20",
    updatedAt: "2026-02-01",
    labels: ["backend", "security", "api"],
    comments: 5,
  },
  {
    id: 2,
    title: "Design login UI",
    description: "Create mockups and design for the login screen",
    status: "Done",
    priority: "High",
    assignee: mockUsers[3],
    project: mockProjects[0],
    dueDate: "2026-02-05",
    createdAt: "2026-01-15",
    updatedAt: "2026-01-30",
    labels: ["design", "ui"],
    comments: 3,
  },
  {
    id: 3,
    title: "Fix responsive layout issues",
    description:
      "Resolve layout problems on mobile devices for better user experience",
    status: "In Progress",
    priority: "Medium",
    assignee: mockUsers[1],
    project: mockProjects[0],
    dueDate: "2026-02-20",
    createdAt: "2026-01-25",
    updatedAt: "2026-02-02",
    labels: ["frontend", "bug"],
    comments: 2,
  },
  {
    id: 4,
    title: "Write API documentation",
    description: "Create comprehensive documentation for all API endpoints",
    status: "TODO",
    priority: "Medium",
    assignee: mockUsers[2],
    project: mockProjects[1],
    dueDate: "2026-02-28",
    createdAt: "2026-02-01",
    updatedAt: "2026-02-02",
    labels: ["documentation", "api"],
    comments: 0,
  },
  {
    id: 5,
    title: "Database optimization",
    description: "Optimize slow queries and add proper indexing",
    status: "TODO",
    priority: "Critical",
    assignee: mockUsers[2],
    project: mockProjects[1],
    dueDate: "2026-02-10",
    createdAt: "2026-01-28",
    updatedAt: "2026-02-01",
    labels: ["backend", "performance"],
    comments: 8,
  },
  {
    id: 6,
    title: "Create component library",
    description:
      "Build reusable component library for consistency across products",
    status: "In Review",
    priority: "High",
    assignee: mockUsers[3],
    project: mockProjects[2],
    dueDate: "2026-02-25",
    createdAt: "2026-01-30",
    updatedAt: "2026-02-03",
    labels: ["design-system", "components"],
    comments: 12,
  },
];

export { mockTasks, mockProjects, mockUsers };
