# TaskFlow - Professional Task Management Application

A fully-featured task tracking application built with React, TypeScript, and Tailwind CSS. Inspired by Jira, TaskFlow provides a complete solution for managing projects, tasks, and team members.

## Features

### 🎯 Core Features

- **Dashboard**: Overview of all tasks, projects, and team statistics
- **Task Management**: Create, view, and manage tasks with detailed information
- **Project Management**: Organize tasks by projects with team assignments
- **User Management**: Manage team members and their roles
- **Advanced Filtering**: Filter tasks by status and priority
- **Search Functionality**: Quick search across tasks and users
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### 📊 Task Features

- **Status Tracking**: TODO, In Progress, In Review, Done
- **Priority Levels**: Low, Medium, High, Critical
- **Assignees**: Assign tasks to team members
- **Labels**: Organize tasks with custom labels
- **Due Dates**: Track task deadlines
- **Comments**: Collaborate on tasks with comments
- **Project Association**: Link tasks to specific projects

### 👥 Team Management

- **User Profiles**: View and manage user information
- **Role Assignment**: Assign different roles to team members
- **Project Teams**: View team members assigned to projects
- **Activity Tracking**: See who created and updated tasks

## Project Structure

```
typescript/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx        # Main dashboard component
│   │   ├── TaskList.tsx          # Task listing and filtering
│   │   ├── TaskDetails.tsx       # Individual task details view
│   │   ├── TaskCard.tsx          # Reusable task card component
│   │   ├── ProjectManagement.tsx # Project management interface
│   │   ├── UserManagement.tsx    # User management interface
│   │   └── Sidebar.tsx           # Navigation sidebar
│   ├── data/
│   │   └── mockData.ts           # Mock data for demonstration
│   ├── App.tsx                   # Main app component with routing
│   ├── index.tsx                 # React entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies

```

## Technology Stack

- **Frontend Framework**: React 19.2
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 4.1
- **Routing**: React Router v7
- **Icons**: Lucide React
- **Build Tool**: Vite 6.4
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:

```bash
cd /Users/manindra/Desktop/typescript
```

2. Install dependencies (already done):

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`.

### Building for Production

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Mock Data

The application comes with comprehensive mock data including:

- **6 Tasks**: With various statuses, priorities, and assignments
- **3 Projects**: With team members and descriptions
- **4 Users**: Team members with different roles

All data is stored in `src/data/mockData.ts` and can be easily replaced with real API calls.

## Key Components

### Dashboard

- Summary statistics (Total tasks, Open, In Progress, Completed)
- Recent tasks grid
- Active projects list
- Team members display

### Task List

- Grid view of all tasks
- Search by title or description
- Filter by status and priority
- Task cards with detailed information

### Task Details

- Full task information
- Status and priority management
- Due date tracking
- Assignee information
- Project association
- Labels and comments section
- Edit and delete options

### Project Management

- All projects in card view
- Project lead information
- Team member avatars
- Quick actions for viewing and team management

### User Management

- All users in table format
- Search by name or email
- Role assignment dropdown
- User status display
- Edit and delete actions

## Color Scheme

- **Primary**: #0052CC (Blue)
- **Success**: #36B37E (Green)
- **Warning**: #FFAB00 (Amber)
- **Danger**: #DE350B (Red)
- **Secondary**: #F87462 (Orange)

## Responsive Design

The application is fully responsive with:

- Mobile-first approach
- Collapsible sidebar on mobile
- Adaptive grid layouts
- Touch-friendly interactions

## Future Enhancements

- Real API integration
- Authentication and authorization
- Drag-and-drop task management
- Kanban board view
- Calendar view
- Advanced reporting and analytics
- Activity feed and notifications
- Dark mode support
- Export functionality
- Real-time collaboration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

---

**TaskFlow** - Manage your projects like a pro! 🚀
