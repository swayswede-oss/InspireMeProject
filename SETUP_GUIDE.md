# Inspire Music - Frontend

A comprehensive music lesson management platform built with **React + TypeScript + Vite**. This frontend application manages student-teacher interactions, lesson scheduling, and lesson tracking.

## 🚀 Features

- **Authentication System**: JWT-based login with role-based access control
- **Role-Based Dashboards**: Custom dashboards for Students, Teachers, Admins, and Bosses
- **Lesson Management**: Schedule, view, and manage music lessons
- **Protected Routes**: Secure routing based on user permissions
- **Error Handling**: Global error boundaries for graceful error handling
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Real-time Updates**: Seamless API integration with the backend

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Frontend Requirements
- **Node.js** (v18+)
- **npm** or **yarn**
- **(Optional) VS Code** for development

### Backend Requirements
- **Java 17** (Eclipse Adoptium JDK)
- **Apache Maven 3.9.9**
- **PostgreSQL 12+**

## 🔧 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd inspire-music-frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Configuration

Create a `.env` file in the root directory (if needed):

```env
VITE_API_URL=http://localhost:8080
```

The app proxies API requests to the backend automatically via Vite configuration.

### Step 4: Start PostgreSQL

Ensure PostgreSQL is running with the correct database:

```sql
CREATE DATABASE inspireme_db;
-- User: postgres, Password: postgres
```

**Windows (using PowerShell):**
```powershell
# Start PostgreSQL service
net start PostgreSQL-x64-15
```

**macOS (using Homebrew):**
```bash
brew services start postgresql
```

**Linux (using systemctl):**
```bash
sudo systemctl start postgresql
```

### Step 5: Start the Backend Server

Configure the backend path first, then run the helper script.

**Option A: set it for the current PowerShell session**
```powershell
$env:INSPIREME_BACKEND_PATH = 'C:\path\to\your\backend'
cd scripts
./start-backend.ps1
```

**Option B: pass the path directly**
```powershell
cd scripts
./start-backend.ps1 -BackendPath 'C:\path\to\your\backend'
```

**Optional validation-only check**
```powershell
./start-backend.ps1 -BackendPath 'C:\path\to\your\backend' -ValidateOnly
```

This script will:
- Validate Java and Maven installations
- Validate the configured backend path contains `pom.xml`
- Check PostgreSQL connectivity
- Start the Spring Boot backend on `http://localhost:8080`

**Manual Maven command (all platforms):**
```bash
cd /path/to/backend
mvn spring-boot:run
```

The backend should output: `Tomcat started on port 8080`

### Step 6: Start the Frontend Development Server

```bash
npm run dev
```

The frontend will start on **`http://localhost:5174`**

## 📚 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Kill process on port 5174 (if needed)
npm run kill:5174
```

## 🏗️ Project Structure

```
src/
├── api/                    # API service clients
│   ├── axiosInstance.ts   # Axios configuration
│   ├── backendStatusService.ts
│   ├── errorFormatting.ts
│   └── lessonClient.ts    # Lesson API endpoints
├── components/            # Reusable React components
│   ├── ErrorBoundary.tsx  # Global error handler
│   ├── ProtectedRoute.tsx # Route protection
│   ├── Editor/            # Rich text editor
│   └── layout/
│       └── Navbar.tsx     # Navigation component
├── context/              # React Context
│   └── authContext.tsx   # Authentication state
├── features/
│   └── auth/
│       └── authService.ts
├── pages/                # Page components
│   ├── Login/
│   ├── TeacherDashboard.tsx
│   ├── StudentDashboard.tsx
│   ├── BossDashboard.tsx
│   └── LessonDashboard.tsx
├── types/               # TypeScript definitions
│   ├── index.ts
│   └── UserRole.tsx
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## 🔐 Authentication Flow

1. **Login Page** (`/login`)
   - User enters email and password
   - Credentials sent to backend: `POST /auth/login`
   - Backend returns JWT token + user object

2. **Token Storage**
   - Token stored in `localStorage` as `token`
   - User data stored as `user`

3. **Axios Interceptor**
   - All API requests automatically include `Authorization: Bearer <token>`
   - Token automatically injected via `axiosInstance.ts`

4. **Route Protection**
   - `ProtectedRoute` component validates user authentication
   - Routes restricted by role (STUDENT, TEACHER, ADMIN, BOSS)

5. **Automatic Redirect**
   - Post-login redirect based on user role:
     - **STUDENT** → `/student`
     - **TEACHER** → `/teacher`
     - **ADMIN/BOSS** → `/boss`

## 📊 User Roles

| Role | Access | Features |
|------|--------|----------|
| **STUDENT** | `/student`, `/lessons` | View own lessons, view notes |
| **TEACHER** | `/teacher`, `/lessons` | Schedule lessons, manage students |
| **ADMIN** | `/boss`, `/lessons`, `/reports` | Full access, reports |
| **BOSS** | `/boss`, `/lessons`, `/reports` | Full access, reports |

## 🎯 Lesson Management

### Features
- **Schedule New Lessons**: Teachers can create lessons for students
- **View Lessons**: See all lessons the user is involved in
- **Cancel Lessons**: Remove scheduled lessons
- **Filter by Role**: Students see their lessons, teachers see their student's lessons

### API Endpoints
```
POST    /api/lessons/schedule              Create a lesson
GET     /api/lessons/{id}                  Get lesson by ID
GET     /api/lessons/student/{studentId}   Get student's lessons
GET     /api/lessons/teacher/{teacherId}   Get teacher's lessons
DELETE  /api/lessons/{id}                  Cancel a lesson
```

## 🐛 Error Handling

The app includes a **Global Error Boundary** that catches runtime errors and displays a user-friendly error page with options to:
- Go to home page
- Reload page
- Contact support

Errors are logged to the browser console for debugging.

## 🔗 API Integration

### Axios Configuration
All API requests go through `src/api/axiosInstance.ts`:
- **Base URL**: `http://localhost:8080`
- **Timeout**: 30 seconds
- **Auth Header**: Automatically added from `localStorage`

### Example API Call
```typescript
import { LessonClient } from '../api/lessonClient';

// Schedule a lesson
const lesson = await LessonClient.scheduleLesson({
  teacherId: 't1',
  studentId: 's1',
  scheduledAt: '2024-04-25T14:00:00',
  durationMinutes: 45
});
```

## 📝 TypeScript Interfaces

### User
```typescript
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN' | 'BOSS';
}
```

### Lesson
```typescript
interface Lesson {
  id: string;
  teacherId: string;
  studentId: string;
  scheduledAt: string; // ISO format
  durationMinutes: number;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}
```

## 🧪 Test Users

Available test users in `db.json`:

| Email | Password | Role |
|-------|----------|------|
| boss1@inspireme.local | - | BOSS |
| teacher1@inspireme.local | - | TEACHER |
| student1@inspireme.local | - | STUDENT |
| admin1@inspireme.local | - | ADMIN |

**Note**: Actual authentication is handled by the backend. Update credentials in your backend database.

## 🚨 Troubleshooting

### Backend Connection Error (500)
**Problem**: Lesson page shows "Failed to load resource: 500 (Internal Server Error)"

**Solution**:
1. Verify backend is running: `mvn spring-boot:run`
2. Check PostgreSQL is running
3. Verify backend has Lesson endpoints implemented
4. Check console logs for error details

### Port Already in Use
```bash
# Kill process on port 5174
npm run kill:5174

# Or manually:
lsof -ti:5174 | xargs kill -9  # macOS/Linux
Get-Process -Name node | Stop-Process  # PowerShell
```

### CORS Errors
- Verify backend has CORS enabled
- Check `vite.config.ts` proxy configuration
- Ensure API requests use correct base URL

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📦 Dependencies

### Main
- **React 18+**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS
- **Tiptap**: Rich text editor

### Dev
- **Vite**: Build tool
- **ESLint**: Code linting
- **PostCSS**: CSS processing

## 🔄 Continuous Development

### Development Workflow
1. Start backend: `./scripts/start-backend.ps1`
2. Start frontend: `npm run dev`
3. Open browser: `http://localhost:5174`
4. Login with test credentials
5. Make changes - HMR automatically reloads

### Hot Module Replacement (HMR)
Changes to React components automatically reload in the browser without losing state.

## 📖 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Spring Boot Docs](https://spring.io/projects/spring-boot)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -m 'Add my feature'`
3. Push to branch: `git push origin feature/my-feature`
4. Create Pull Request

## 📄 License

MIT License - See LICENSE file for details

## 💬 Support

For issues and questions:
1. Check existing issues in GitHub
2. Create a new issue with detailed description
3. Include error messages and screenshots

---

**Last Updated**: April 18, 2026  
**Frontend Version**: 1.0.0  
**Backend Version**: 3.3.5 (Spring Boot)
