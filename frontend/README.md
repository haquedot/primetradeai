# PrimeTrade Frontend

Production-ready Next.js frontend with Redux Toolkit for state management and Tailwind CSS for styling.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **State Management**: Redux Toolkit
- **UI Framework**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **API Client**: Axios
- **Language**: TypeScript

## Project Structure

```
frontend/
├── app/
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── dashboard/          # Protected dashboard page
│   ├── layout.tsx          # Root layout with Redux provider
│   ├── globals.css         # Global styles
│   └── providers.tsx       # Redux Provider wrapper
├── components/
│   ├── forms/              # Reusable forms (Login, Register, CreateTask)
│   ├── ui/                 # Basic UI components (Button, Input, Alert, Badge, etc)
│   ├── layout/             # Layout components (Header, AuthLayout)
│   └── tasks/              # Task-specific components (TaskList, TaskFilters)
├── redux/
│   ├── store.ts            # Redux store configuration
│   ├── authSlice.ts        # Auth state management
│   └── tasksSlice.ts       # Tasks state management
├── services/
│   └── api.ts              # Axios instance with interceptors
├── hooks/
│   ├── useAuth.ts          # Authentication hook
│   └── useTasks.ts         # Tasks hook
├── tailwind.config.ts      # Tailwind configuration
├── next.config.js          # Next.js configuration
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
cd frontend
npm install
```

### Environment Setup

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Running the Development Server

```bash
npm run dev
```

App runs on `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

## Architecture Overview

### State Management (Redux Toolkit)

**Auth State** (`authSlice.ts`)
- `token` - JWT token from backend
- `user` - Current user object
- `loading` - Loading state
- `error` - Error messages
- `isAuthenticated` - Boolean flag

**Tasks State** (`tasksSlice.ts`)
- `items` - Array of task objects
- `loading` - Loading state
- `error` - Error messages
- `pagination` - Page info (page, limit, total, pages)
- `filters` - Active filters (status, priority, search)

### API Service Layer

`services/api.ts` provides:
- Axios instance with automatic token injection
- 401 response handling (auto logout)
- CORS credentials enabled
- Auth endpoints (register, login, getMe, updateProfile, logout)
- Tasks endpoints (create, getAll, getOne, update, delete)

### Custom Hooks

**useAuth** - Manages authentication
- `register(data)` - Register new user
- `login(data)` - Login user
- `getMe()` - Fetch current user
- `updateProfile(data)` - Update user profile
- `logout()` - Logout user

**useTasks** - Manages tasks
- `fetchTasks(page, filters)` - Get paginated tasks
- `createTask(data)` - Create new task
- `updateTask(id, data)` - Update task
- `deleteTask(id)` - Delete task
- `applyFilters(filters)` - Set filters
- `changePage(page)` - Change page

### Component Hierarchy

```
RootLayout (with ReduxProvider)
├── /login
│   └── LoginForm
├── /register
│   └── RegisterForm
└── /dashboard
    └── AuthLayout
        ├── Header
        └── DashboardPage
            ├── TaskFilters
            ├── CreateTaskForm
            └── TaskList
```

## Key Features

### Authentication Flow
1. User registers/logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token auto-injected in API requests
5. Protected routes use middleware check
6. 401 response triggers auto logout

### Form Validation
- React Hook Form for efficient form handling
- Zod for schema validation
- Real-time error display
- Password confirmation on register

### Task Management
- Create tasks with title, description, priority, due date
- List tasks with pagination
- Filter by status, priority, search
- Update task status via dropdown
- Delete with confirmation modal
- Loading skeletons during fetch

### UI/UX
- Clean, minimal design (not over-styled)
- Consistent component library
- Loading indicators
- Error alerts
- Empty states
- Responsive layout
- Hover states for interactivity

## Scalability Considerations

### Frontend Scaling

**Code Splitting**
- Next.js automatically code-splits at page boundaries
- Routes loaded on demand
- Improves initial load time

**Caching Strategies**
- localStorage for token persistence
- Redux state caching
- HTTP caching headers from backend

**Performance Optimization**
- Image optimization (next/image)
- CSS minification (Tailwind PurgeCSS)
- React component memoization
- Route prefetching

**State Management at Scale**
- Redux for centralized state
- Services layer abstraction
- Easy to add middleware for async thunks
- Normalized state structure possible

**Potential Improvements**
- Redux Thunk for async actions
- Redux Persist for state hydration
- Infinite scroll vs pagination
- Virtual scrolling for large lists
- Service Worker for offline support
- WebSocket integration for real-time updates

### Backend Integration

**API Communication**
- Axios instance with interceptors
- Error handling with automatic retry logic possible
- Token refresh mechanism ready
- Rate limiting client-side possible

**Authentication Improvements**
- Implement refresh token rotation
- Add CSRF protection
- Session timeout handling
- Remember me functionality

## Styling Approach

### Tailwind CSS Configuration
- Extended color palette with neutral focus
- Minimal, practical spacing scale
- Component layer utilities (.btn-primary, .card, etc)
- No gradient overload or glassmorphism

### Design Philosophy
- Real, internal-tool aesthetic
- Functional over fancy
- Subtle hover states
- Consistent spacing and typography
- No unnecessary animations

## Error Handling

### Client-Side
- Form validation with helpful messages
- API error display in alerts
- Network error detection
- User-friendly error messages

### State Management
- Global error state in Redux
- Error clearing on actions
- Error retry capability

## Development Workflow

```bash
# Start development server
npm run dev

# Type checking
npx tsc --noEmit

# Build for production
npm run build

# Start production server
npm start
```

## Future Enhancements

- [ ] Dark mode support
- [ ] Keyboard shortcuts
- [ ] Task bulk operations
- [ ] Export to CSV/PDF
- [ ] Real-time updates via WebSocket
- [ ] Offline support
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Team collaboration
- [ ] Email notifications

## Dependencies

**Core**
- `next` - React framework
- `react`, `react-dom` - UI library
- `@reduxjs/toolkit`, `react-redux` - State management
- `tailwindcss` - Styling

**Forms & Validation**
- `react-hook-form` - Form management
- `zod` - Schema validation
- `@hookform/resolvers` - RHF integration

**API & Utils**
- `axios` - HTTP client
- `clsx` - Conditional classes
- `date-fns` - Date formatting

## License

MIT
