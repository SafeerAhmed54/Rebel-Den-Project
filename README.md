# Frontend Developer Trial Task - Dashboard UI

A responsive, pixel-perfect dashboard application built with React, Vite, Tailwind CSS, and React Bootstrap.

## Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## Component Structure

```
src/
├── components/
│   ├── Button/              # Reusable button component with variants
│   ├── Card/                # Generic card component for all card types
│   ├── EditorPanel/         # Project details and notes submission
│   ├── header/              # Top header with user info and points
│   ├── Leaderboard/         # Ranked users display
│   ├── ProgressBar/         # Animated XP progress bar (React Bootstrap)
│   ├── ProgressSection/     # XP section with doctor images
│   ├── ProjectList/         # Scrollable project cards
│   └── Sidebar/             # Left navigation menu
├── context/
│   └── AppContext.jsx       # Global state management
├── pages/
│   └── dashboard/           # Main dashboard page
├── media/                   # Images and assets
├── App.jsx                  # Root component
└── main.jsx                 # Application entry point
```

### Component Hierarchy

```
App
└── AppProvider (Context)
    └── Dashboard
        ├── Sidebar
        │   └── Button (multiple instances)
        ├── Header
        └── Main Content
            ├── ProgressSection
            │   └── ProgressBar
            ├── ProjectList
            │   └── Card (multiple instances)
            ├── EditorPanel
            └── Leaderboard
                └── Card (multiple instances)
```

---

## State Management Approach

### Context API Implementation

The application uses React Context API for global state management, providing a centralized store for all application data.

**Location**: `src/context/AppContext.jsx`

### State Structure

```javascript
{
  user: {
    name: string,
    avatar: string,
    points: number,
    xp: number,
    maxXp: number
  },
  projects: Array<{
    id: number,
    title: string,
    description: string
  }>,
  leaderboard: Array<{
    id: number,
    name: string,
    score: number,
    rank: number,
    avatar: string
  }>,
  selectedProject: object | null,
  notes: string,
  activeMenu: string,
  loading: boolean,
  error: string | null
}
```

### Why Context API?

- **Simplicity**: Easy to set up and understand
- **No External Dependencies**: Built into React
- **Sufficient for App Size**: Perfect for small to medium applications
- **Prevents Prop Drilling**: Components access state directly
- **Centralized Logic**: All data fetching and state updates in one place

### State Management Functions

- `fetchData()` - Fetches all initial data from mock API
- `submitNotes()` - Handles note submission with simulated API call
- `setSelectedProject()` - Updates currently selected project
- `setActiveMenu()` - Manages sidebar navigation state

---

## API Integration

### Mock API Setup

The application uses a static JSON file for mock data instead of json-server.

**Location**: `public/mockData.json`

### Endpoints

#### GET /mockData.json
Fetches all application data in a single request.

**Response Structure**:
```json
{
  "user": {
    "name": "John Doe",
    "avatar": "https://...",
    "points": 1250,
    "xp": 75,
    "maxXp": 100
  },
  "projects": [
    {
      "id": 1,
      "title": "E-commerce Platform",
      "description": "Build a full-stack e-commerce platform..."
    }
  ],
  "leaderboard": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "score": 2850,
      "rank": 1,
      "avatar": "https://..."
    }
  ]
}
```

#### POST /notes (Simulated)
Submits user notes for a selected project.

**Request**:
```javascript
{
  projectId: number,
  noteContent: string
}
```

**Response**:
```javascript
{
  success: boolean,
  message: string
}
```

### API Features

#### Loading States
- Skeleton loaders displayed during data fetch
- Prevents layout shift
- Improves perceived performance

#### Error Handling
- Try-catch blocks around all API calls
- User-friendly error messages
- Error state displayed in UI
- Console logging for debugging

#### Success Feedback
- Green success messages after actions
- Auto-dismiss after 3 seconds
- Visual confirmation for user actions

### Data Flow

1. **App Mount** → `AppContext` fetches data from `/mockData.json`
2. **Loading State** → Components show skeleton loaders
3. **Data Received** → State updated, components re-render with data
4. **User Interaction** → State updates trigger UI changes
5. **API Calls** → Simulated with setTimeout for realistic behavior

---

## ✨ Key Features

### 1. Responsive Layout
- Sidebar navigation (left)
- Full-width header (top)
- Three-column main content (Projects | Editor | Leaderboard)
- Tailwind CSS responsive utilities

### 2. Component Reusability
- **Card Component**: Used for both projects and leaderboard
- **Button Component**: Sidebar navigation and actions
- **ProgressBar Component**: Animated XP display with React Bootstrap

### 3. Animations
- Progress bar: Smooth width transition (1s duration)
- Cards: Hover lift effect with shadow increase
- Sidebar: Active state with scale transform
- Transitions: 300ms on all interactive elements

### 4. State Management
- Context API for global state
- Centralized data fetching
- Efficient re-rendering

### 5. User Experience
- Loading skeletons
- Error messages
- Success feedback
- Hover effects
- Active state indicators
- Smooth scrolling

---

## Technologies Used

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 3.4.19** - Utility-first CSS framework
- **React Bootstrap 2.10.10** - Bootstrap components for React
- **Bootstrap 5.3.8** - CSS framework
- **Lucide React 1.8.0** - Icon library
- **Context API** - State management

---

## Project Structure Details

### Reusable Components

#### Card Component
Generic card wrapper with variants:
- `default` - White background
- `primary` - Indigo background
- `gradient` - Yellow to orange gradient (for top leaderboard)
- `blue` - Blue gradient

Props: `children`, `onClick`, `variant`, `isSelected`, `className`, `hover`

#### Button Component
Flexible button with variants:
- `default` - Light text with hover
- `active` - Highlighted with scale effect
- `danger` - Red styling for logout
- `primary` - Indigo background
- `secondary` - Gray background

Props: `children`, `onClick`, `variant`, `icon`, `className`, `disabled`, `type`

#### ProgressBar Component
Animated progress bar using React Bootstrap:
- Striped animation
- Customizable variants (success, info, warning, danger)
- Icon support
- Label display
- Smooth transitions

Props: `current`, `max`, `showLabels`, `showIcon`, `icon`, `height`, `animated`, `striped`, `variant`

### Page Components

#### Dashboard
Main page that composes all components together with proper layout.

#### Sidebar
- Logo and branding
- Navigation menu with icons
- Active state management
- Logout button

#### Header
- User greeting
- Points badge with gradient
- User avatar
- Responsive layout

#### ProgressSection
- XP progress bar with React Bootstrap
- Doctor images on left and right
- Level indicator
- Animated on load

#### ProjectList
- Fetches projects from API
- Scrollable card list
- Click to select
- Visual selection indicator

#### Leaderboard
- Fetches leaderboard from API
- Ranked user display
- Profile avatars
- Special styling for rank #1

#### EditorPanel
- Shows selected project details
- Notes textarea
- Submit functionality
- Success/error feedback

---

## Design Decisions

### Why Single Card Component?
- **DRY Principle**: Don't Repeat Yourself
- **Maintainability**: Changes in one place
- **Flexibility**: Variants handle different styles
- **Consistency**: Same behavior across app

### Why Context API Over Redux?
- **Simplicity**: Less boilerplate
- **Built-in**: No extra dependencies
- **Sufficient**: App size doesn't require Redux
- **Learning Curve**: Easier for team members

### Why React Bootstrap for Progress Bar?
- **Striped Animation**: Built-in feature
- **Accessibility**: ARIA attributes included
- **Customizable**: Variants and props
- **Reliable**: Well-tested library

### Why Tailwind CSS?
- **Utility-First**: Rapid development
- **Responsive**: Built-in breakpoints
- **Customizable**: Easy theming
- **Small Bundle**: Purges unused CSS

---

## Testing the Application

### Manual Testing Checklist

1. **Data Loading**
   - Open browser console (F12)
   - Check for successful data fetch logs
   - Verify no errors in console

2. **Sidebar Navigation**
   - Click different menu items
   - Verify active state changes
   - Check hover effects

3. **Project Selection**
   - Click on project cards
   - Verify selection indicator appears
   - Check editor panel updates

4. **Notes Submission**
   - Select a project
   - Type notes in textarea
   - Click Submit Notes
   - Verify success message appears

5. **Animations**
   - Refresh page to see progress bar animate
   - Hover over cards to see lift effect
   - Check smooth transitions

6. **Responsive Design**
   - Resize browser window
   - Check layout adapts properly
   - Test on different screen sizes

---

## Future Enhancements

- Add real backend API integration
- Implement user authentication
- Add dark mode toggle
- Mobile responsive sidebar (hamburger menu)
- Add more project filters
- Implement search functionality
- Add pagination for large lists
- Real-time updates with WebSockets
- Unit and integration tests
- E2E testing with Cypress

---

## License

This project was created as a trial task for a Frontend Developer position.

---

## 👤 Author

Created as part of the Frontend Developer Trial Task

---

## Acknowledgments

- Design inspiration: https://bachecaa.vercel.app/
- Icons: Lucide React
- UI Components: React Bootstrap
- Styling: Tailwind CSS
