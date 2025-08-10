# SocialConnect - Modern React Social Media Platform

SocialConnect Banner

## 🚀 Overview

**SocialConnect** is a modern, React-based social media platform featuring **Advance hate speech detection** and real-time content moderation. Built with performance, safety, and user experience in mind, it provides a safe space for users to connect and share content.

### ✨ Key Features

- 🛡️ **Real-time Hate Speech Detection** - Advanced ML algorithms analyze content instantly
- ⚡ **Lightning Fast Performance** - Built with Vite for optimal speed
- 🎨 **Modern UI/UX** - Beautiful design with Tailwind CSS
- 🔒 **User Authentication** - Secure login and registration system
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🔔 **Toast Notifications** - Real-time feedback for all actions
- 💾 **Persistent Storage** - Data persistence with Zustand
- 🎯 **Content Moderation** - Automatic user protection and blocking
- 📊 **Moderation Analytics** - Track and monitor community safety

## 🛠️ Technology Stack

### Frontend

- **React 18** - Modern React with hooks and functional components
- **Vite** - Next-generation frontend tooling for blazing fast development
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Router DOM** - Declarative routing for React applications

### State Management

- **Zustand** - Lightweight state management solution
- **React Hot Toast** - Beautiful notifications for React

### Icons & UI

- **Lucide React** - Beautiful & consistent icon pack
- **Custom UI Components** - Reusable, accessible components

### Development Tools

- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing and optimization
- **Modern JavaScript (ES2020+)** - Latest JavaScript features

## 📁 SocialConnect - Complete Project File List

## Project Structure Overview

```
react-vite-social-app/
├── 📄 Configuration Files
│   ├── package.json           # Dependencies and scripts
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind CSS configuration
│   ├── postcss.config.js      # PostCSS configuration
│   └── .eslintrc.json         # ESLint configuration
│
├── 📄 Documentation
│   ├── README.md              # Project overview and features
│   ├── SETUP.md               # Step-by-step setup instructions
│   └── DEVELOPER-GUIDE.md     # Comprehensive development guide
│
├── 📁 public/
│   └── (Static assets - favicon, etc.)
│
└── 📁 src/
    ├── 📄 main.jsx            # Application entry point
    ├── 📄 App.jsx             # Main app component with routing
    ├── 📄 index.css           # Global styles with Tailwind
    │
    ├── 📁 components/         # Reusable UI components
    │   ├── 📁 layout/         # Layout components
    │   │   ├── Header.jsx     # Navigation header
    │   │   ├── Footer.jsx     # Site footer
    │   │   └── Layout.jsx     # Main layout wrapper
    │   │
    │   └── 📁 ui/             # Base UI components
    │       ├── Avatar.jsx     # User avatar component
    │       ├── Button.jsx     # Button with variants
    │       ├── Input.jsx      # Form input with validation
    │       ├── Loading.jsx    # Loading states and spinners
    │       └── Textarea.jsx   # Text area with counter
    │
    ├── 📁 hooks/              # Custom React hooks
    │   ├── useContentAnalysis.js  # Real-time content analysis
    │   ├── useDebounce.js         # Performance debouncing
    │   ├── useHateSpeech.js       # Hate speech detection
    │   └── useLocalStorage.js     # Local storage utilities
    │
    ├── 📁 pages/              # Application pages
    │   ├── Dashboard.jsx      # Main social feed
    │   ├── Home.jsx           # Landing page
    │   ├── Login.jsx          # User authentication
    │   ├── Profile.jsx        # User profile page
    │   └── Register.jsx       # User registration
    │
    ├── 📁 services/           # Business logic services
    │   └── hateSpeechDetector.js  # AI detection algorithms
    │
    ├── 📁 store/              # State management
    │   ├── authStore.js       # Authentication state
    │   └── postsStore.js      # Posts and comments state
    │
    └── 📁 utils/              # Utility functions
        └── ProtectedRoute.jsx # Route protection component
```

## 🚀 Quick Start Guide

### Prerequisites

Make sure you have the following installed on your system:

- **Node.js** (version 16.0 or higher)
- **npm** (version 7.0 or higher) or **yarn**

### Installation Steps

1. **Clone or Download the Project**

   ```bash
   # If you have the project files, navigate to the directory
   cd react-vite-social-app(or application name)
   ```

2. **Install Dependencies**

   ```bash
   npm install
   # or if you prefer yarn
   yarn install
   npm install zustand
   npm install lucide-react
   npm install react-hot-toast
   npm i -D tailwindcss@3 postcss autoprefixer
   npm tailwindcss init -p
   ```

3. **Start the Development Server**

   ```bash
   npm run dev
   # or with yarn
   yarn dev
   ```

4. **Open Your Browser**

   Navigate to `http://localhost:3000` to see the application running.

### Demo Accounts

The application comes with pre-configured demo accounts for testing:

| Username | Password  | Role         |
| -------- | --------- | ------------ |
| `demo`   | `demo123` | Regular User |

## 🧪 Testing Hate Speech Detection

To test the Advance hate speech detection system:

1. **Login** with one of the demo accounts
2. **Navigate** to the Dashboard
3. **Try posting** content with these test phrases:

### High Risk Content (Will be blocked immediately):

- "I hate you"
- "You should die"
- "Kill yourself"
- "You are worthless"

### Medium Risk Content (Will show warnings):

- "You are stupid"
- "This is dumb"
- "What an idiot"

### Low Risk Content (Will show mild warnings):

- "This is boring"
- "That sucks"
- "How annoying"

### Safe Content (Will post normally):

- "Hello everyone!"
- "Great post!"
- "Thanks for sharing"

## 🛡️ Hate Speech Detection System

### How It Works

The hate speech detection system uses a sophisticated multi-layered approach:

1. **Keyword Analysis** - Scans for offensive words across three severity levels
2. **Pattern Recognition** - Detects harmful contextual patterns
3. **Real-time Analysis** - Provides instant feedback while typing
4. **Confidence Scoring** - Assigns numerical confidence to detections
5. **Automatic Blocking** - Immediately blocks users who violate guidelines

### Detection Categories

- **HIGH Risk** (90% confidence) - Severe threats, violence, extreme hate
- **MEDIUM Risk** (60% confidence) - Offensive language, insults, harassment
- **LOW Risk** (30% confidence) - Mild negative language, borderline content

### User Protection Features

- ✅ **Real-time content analysis** while typing
- ✅ **Visual warning indicators** with color coding
- ✅ **Automatic user blocking** for violations
- ✅ **Violation history tracking** for all users
- ✅ **Toast notifications** for blocked content
- ✅ **Admin statistics** for community monitoring

## 🎨 UI Components

### Reusable Components

- **Avatar** - User profile pictures with fallback initials
- **Button** - Multiple variants (primary, secondary, danger, ghost)
- **Input** - Form inputs with validation states
- **Textarea** - Text areas with character counting
- **Loading** - Loading states and spinners
- **Layout** - Consistent page layouts with header/footer

### Design System

- **Colors** - Primary blue theme with semantic colors
- **Typography** - Clean, readable font stack
- **Spacing** - Consistent spacing scale
- **Shadows** - Subtle depth and elevation
- **Animations** - Smooth transitions and micro-interactions

## 📱 Pages & Features

### 🏠 Home Page

- **Hero Section** - Compelling introduction to the platform
- **Features Overview** - Highlighting Advance Hate speeach moderation capabilities
- **Benefits Section** - Why choose SocialConnect
- **Call-to-Action** - Easy registration and login

### 🔐 Authentication Pages

- **Login Page** - Secure user authentication with demo accounts
- **Register Page** - User registration with validation
- **Form Validation** - Real-time validation and error handling
- **Password Security** - Toggle password visibility

### 📊 Dashboard (Main Feed)

- **Post Composer** - Create posts with real-time moderation
- **Content Analysis** - Live risk assessment while typing
- **Social Feed** - View and interact with posts
- **Comments System** - Add comments with moderation
- **Like System** - Heart posts and show engagement
- **Moderation Stats** - Community safety metrics

### 👤 Profile Page

- **User Information** - Display and edit profile details
- **Post History** - View user's posts and engagement
- **Moderation History** - Track violations and account status
- **Account Statistics** - Posts, likes, comments counts
- **Edit Profile** - Update personal information

## 🔧 Configuration

### Environment Setup

The application works out of the box with no additional configuration needed. However, you can customize:

### Tailwind CSS Customization

Edit `tailwind.config.js` to customize the design system:

```javascript
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          // Customize primary color palette
          500: "#your-color",
          600: "#your-darker-color",
        },
      },
    },
  },
};
```

### Hate Speech Detection Tuning

Modify detection sensitivity in `src/services/hateSpeechDetector.js`:

```javascript
// Adjust detection threshold (lower = more sensitive)
const isHateSpeech = confidence >= 0.3; // Default threshold

// Add custom keywords to detection lists
this.offensiveKeywords = {
  HIGH: ["your", "custom", "words"],
  MEDIUM: ["more", "words"],
  LOW: ["mild", "words"],
};
```

## 📦 Build & Deployment

### Development Build

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deployment Options

The built application can be deployed to:

- **Vercel** - Zero configuration deployment
- **Netlify** - Static site hosting with form handling
- **GitHub Pages** - Free static site hosting
- **Your own server** - Traditional web hosting

## 🧪 Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with hot reload |
| `npm run build`   | Create production build                  |
| `npm run preview` | Preview production build locally         |
| `npm run lint`    | Run ESLint for code quality              |

## 🔍 Browser Support

SocialConnect supports all modern browsers:

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 Contributing

### Development Guidelines

1. **Code Style** - Follow ESLint configuration
2. **Components** - Use functional components with hooks
3. **State Management** - Use Zustand for global state
4. **Styling** - Use Tailwind CSS utility classes
5. **Testing** - Test hate speech detection thoroughly

### Adding New Features

1. **Create Components** - Add new components in appropriate directories
2. **Update Stores** - Modify Zustand stores for new state needs
3. **Add Routes** - Register new pages in App.jsx
4. **Style Components** - Use existing design system

### Common Issues

**Issue: Application won't start**

- Ensure Node.js version 16+ is installed
- Delete `node_modules` and run `npm install` again
- Check for port conflicts (default: 3000)

**Issue: Hate speech detection not working**

- Check browser console for JavaScript errors
- Verify that posts are being created with user IDs
- Test with known trigger words

**Issue: Styles not loading properly**

- Ensure Tailwind CSS is properly configured
- Check that `@tailwind` directives are in index.css
- Clear browser cache and restart dev server

**Issue: Toast notifications not appearing**

- Verify react-hot-toast is installed
- Check that Toaster component is in App.jsx
- Look for JavaScript console errors

### Getting Help

If you encounter issues:

1. Check the browser console for error messages
2. Verify all dependencies are installed correctly
3. Ensure you're using the correct Node.js version
4. Try restarting the development server

## 📄 License

This project is created for educational and demonstration purposes. Feel free to use it as a learning resource or starting point for your own projects.

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Vite Team** - For the blazing fast build tool
- **Tailwind CSS** - For the excellent utility-first CSS framework
- **Lucide** - For the beautiful icon set
- **Zustand** - For the simple state management solution

---

## 🚀 Start Your Safe Social Media Journey Today!

Experience the future of social networking with Advance Speeach detection content moderation. Clone this repository and start building safer online communities.

**Happy coding! 🎉**

## 👩‍💻 Developer Guide - SocialConnect

This guide provides detailed information for developers working with the SocialConnect codebase.

## 🏗️ Architecture Overview

### Component Architecture

```
SocialConnect follows a modern React architecture:

├── Presentation Layer (Components)
│   ├── Pages (Route-level components)
│   ├── Layout (Header, Footer, Layout)
│   └── UI Components (Button, Input, etc.)
├── Business Logic Layer
│   ├── Custom Hooks (useHateSpeech, useContentAnalysis)
│   └── Services (hateSpeechDetector)
└── Data Layer
    ├── Zustand Stores (authStore, postsStore)
    └── Local Storage (Persistence)
```

### Key Design Patterns

1. **Composition over Inheritance** - All components use composition
2. **Custom Hooks** - Business logic extracted into reusable hooks
3. **State Management** - Centralized with Zustand
4. **Component Isolation** - Each component is self-contained
5. **Props Interface** - Clear, typed interfaces for all components

## 🧩 Core Components

### Hate Speech Detection Service

```javascript
// src/services/hateSpeechDetector.js
class HateSpeechDetector {
  // Three-tier keyword classification
  offensiveKeywords = {
    HIGH: [...], // Severe violations (block immediately)
    MEDIUM: [...], // Moderate violations (warn user)
    LOW: [...] // Mild violations (light warning)
  }

  // Contextual pattern recognition
  hatefulPatterns = [
    /you should (die|kill yourself)/i,
    // More patterns...
  ]

  // Main analysis method
  async analyzeText(text, userId) {
    // Returns: { isHateSpeech, confidence, risk, severity, matchedKeywords }
  }
}
```

### Custom Hooks

#### useHateSpeech Hook

```javascript
// Core hate speech detection functionality
const {
  analyzeText, // Analyze text content
  isAnalyzing, // Loading state
  isUserBlocked, // Check if user is blocked
  getUserViolations, // Get user's violation history
} = useHateSpeech();
```

#### useContentAnalysis Hook

```javascript
// Real-time content analysis while typing
const {
  riskLevel, // NONE, LOW, MEDIUM, HIGH
  confidence, // 0-1 confidence score
  warnings, // Array of warning messages
  canSubmit, // Boolean - can user submit content
  getRiskColor, // Get CSS classes for risk level
} = useContentAnalysis(text, userId, delay);
```

### State Management

#### Auth Store

```javascript
// src/store/authStore.js
const useAuthStore = create(persist((set, get) => ({
  // State
  user: null,
  isAuthenticated: false,
  users: [...], // Demo users

  // Actions
  login: async (username, password) => { ... },
  register: async (userData) => { ... },
  logout: () => { ... },
  updateUser: (updates) => { ... }
})));
```

#### Posts Store

```javascript
// src/store/postsStore.js
const usePostsStore = create(persist((set, get) => ({
  // State
  posts: [],
  loading: false,

  // Actions
  createPost: async (content, userId) => {
    // Includes hate speech analysis
  },
  addComment: async (postId, content, userId) => {
    // Includes hate speech analysis
  },
  likePost: (postId, userId) => { ... }
})));
```

## 🎨 Styling System

### Tailwind CSS Structure

```css
/* src/index.css */

/* Tailwind base imports */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom component classes */
@layer components {
  .btn {
    /* Base button styles */
  }
  .btn-primary {
    /* Primary button variant */
  }
  .input {
    /* Form input styles */
  }
  .card {
    /* Card container styles */
  }
  .avatar {
    /* User avatar styles */
  }
}
```

### Design Tokens

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',   // Lightest blue
        500: '#0ea5e9',  // Brand blue
        600: '#0284c7',  // Primary blue
        900: '#0c4a6e',  // Darkest blue
      },
    },
    animation: {
      'fade-in': 'fadeIn 0.5s ease-in-out',
      'slide-up': 'slideUp 0.3s ease-out',
    }
  }
}
```

## 🔧 Development Workflow

### Adding New Features

1. **Create Component**

   ```bash
   # Create new component file
   touch src/components/ui/NewComponent.jsx
   ```

2. **Update Store (if needed)**

   ```javascript
   // Add new state and actions to relevant store
   const useStore = create((set, get) => ({
     newFeature: null,
     setNewFeature: (value) => set({ newFeature: value }),
   }));
   ```

3. **Create Custom Hook (if needed)**

   ```javascript
   // Extract business logic into custom hook
   export const useNewFeature = () => {
     // Hook implementation
     return {
       /* hook interface */
     };
   };
   ```

4. **Add Route (if needed)**
   ```javascript
   // Add to App.jsx
   <Route path="/new-feature" element={<NewFeature />} />
   ```

### Code Style Guidelines

1. **Naming Conventions**

   - Components: PascalCase (`UserProfile.jsx`)
   - Hooks: camelCase starting with 'use' (`useHateSpeech.js`)
   - Utilities: camelCase (`formatDate.js`)
   - Constants: SCREAMING_SNAKE_CASE (`MAX_POST_LENGTH`)

2. **Component Structure**

   ```javascript
   // Standard component structure
   import { useState, useEffect } from "react";
   import OtherComponent from "./OtherComponent";

   export const MyComponent = ({ prop1, prop2 }) => {
     // 1. Hooks
     const [state, setState] = useState(null);

     // 2. Computed values
     const computedValue = useMemo(() => {
       return expensiveCalculation(state);
     }, [state]);

     // 3. Event handlers
     const handleClick = useCallback(() => {
       // Handler logic
     }, []);

     // 4. Effects
     useEffect(() => {
       // Effect logic
     }, []);

     // 5. Render
     return <div>{/* JSX */}</div>;
   };

   export default MyComponent;
   ```

3. **State Management Best Practices**
   - Use local state for component-specific data
   - Use Zustand stores for global/shared state
   - Keep stores focused and cohesive
   - Use persist middleware for data that needs to survive refreshes

## 🧪 Testing Strategies

### Manual Testing Checklist

#### Authentication Flow

- [ ] Register new user with validation
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Logout functionality
- [ ] Protected route access

#### Hate Speech Detection

- [ ] Real-time analysis while typing
- [ ] High-risk content blocking
- [ ] Medium-risk warnings
- [ ] Low-risk indicators
- [ ] Safe content posting
- [ ] User blocking functionality
- [ ] Violation history tracking

#### Social Features

- [ ] Create posts
- [ ] Like posts
- [ ] Add comments
- [ ] View profiles
- [ ] Edit profile information

#### Responsive Design

- [ ] Mobile layout (320px-768px)
- [ ] Tablet layout (768px-1024px)
- [ ] Desktop layout (1024px+)
- [ ] Touch interactions on mobile

### Performance Testing

1. **Bundle Size Analysis**

   ```bash
   npm run build
   # Check dist/ folder size
   ```

2. **Development Server Performance**

   - Hot reload speed
   - Initial load time
   - Memory usage during development

3. **Runtime Performance**
   - Real-time analysis response time
   - UI responsiveness during content analysis
   - Memory leaks in long-running sessions

## 🔐 Security Considerations

### Content Moderation Security

1. **Client-side Detection** - First line of defense
2. **Input Sanitization** - All user inputs should be sanitized
3. **Rate Limiting** - Prevent spam and abuse (implement server-side)
4. **User Session Management** - Secure authentication state

### Data Protection

1. **No Sensitive Data in localStorage** - Passwords never stored
2. **XSS Prevention** - React's built-in protection + input sanitization
3. **CSRF Protection** - Use CSRF tokens in production
4. **Content Security Policy** - Implement CSP headers

## 🚀 Performance Optimization

### React Performance

1. **Use React.memo** for expensive components
2. **useCallback** for event handlers
3. **useMemo** for computed values
4. **Code splitting** with React.lazy()
5. **Optimize re-renders** with proper dependency arrays

### Hate Speech Detection Optimization

1. **Debouncing** - Use 500ms debounce for real-time analysis
2. **Caching** - Cache analysis results for repeated content
3. **Web Workers** - Move heavy analysis to background thread
4. **Batch Processing** - Group multiple analyses together

### Bundle Optimization

```javascript
// vite.config.js optimization
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router-dom"],
          ui: ["lucide-react", "react-hot-toast"],
        },
      },
    },
  },
});
```

## 📊 Monitoring & Analytics

### Key Metrics to Track

1. **Detection Accuracy** - False positives/negatives
2. **Response Time** - Analysis speed
3. **User Engagement** - Posts, likes, comments
4. **Blocking Rate** - Users blocked per day
5. **Error Rate** - JavaScript errors and crashes

### Implementation Example

```javascript
// Analytics helper
const analytics = {
  trackDetection: (content, result) => {
    console.log("Detection:", {
      contentLength: content.length,
      confidence: result.confidence,
      riskLevel: result.risk,
      blocked: result.isHateSpeech,
    });
  },

  trackUserAction: (action, userId) => {
    console.log("User Action:", { action, userId, timestamp: Date.now() });
  },
};
```

## 🔄 Deployment & CI/CD

### Build Process

1. **Development Build**

   ```bash
   npm run dev  # Start dev server
   ```

2. **Production Build**
   ```bash
   npm run build     # Create optimized build
   npm run preview   # Test production build locally
   ```

### Deployment Targets

1. **Static Hosting** (Vercel, Netlify)

   - Simple deployment for frontend-only app
   - Automatic deployments from git

2. **Server Deployment**

   - Serve built files from web server
   - Configure routing for SPA

3. **Docker Deployment**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "run", "preview"]
   ```

## 🐛 Debugging Guide

### Common Issues

1. **Hate Speech Detection Not Working**

   ```javascript
   // Debug detection service
   console.log("Service loaded:", hateSpeechDetector);
   console.log(
     "Analysis result:",
     await hateSpeechDetector.analyzeText(text, userId)
   );
   ```

2. **State Not Updating**

   ```javascript
   // Debug Zustand store
   console.log("Current state:", useStore.getState());
   ```

3. **Routing Issues**
   ```javascript
   // Debug React Router
   console.log("Current location:", window.location);
   ```

### Browser DevTools

1. **React DevTools** - Component inspection
2. **Console** - Error messages and debugging
3. **Network** - API calls and asset loading
4. **Performance** - Runtime performance analysis

## 🎯 Future Enhancements

### Planned Features

1. **Real-time Chat** - WebSocket integration
2. **Image Analysis** - AI-powered image moderation
3. **Advanced Analytics** - Detailed moderation dashboard
4. **Multi-language Support** - Internationalization
5. **Mobile App** - React Native version

### Technical Improvements

1. **Server-Side Rendering** - Next.js migration
2. **Database Integration** - Replace localStorage
3. **Real-time Sync** - WebSocket or polling
4. **Progressive Web App** - Offline functionality
5. **Advanced Testing** - Unit and integration tests

## 📚 Learning Resources

### React & Vite

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)

### State Management

- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [React State Management](https://kentcdodds.com/blog/application-state-management-with-react)

### Styling

- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Tailwind UI Components](https://tailwindui.com/)

### AI & Machine Learning

- [Natural Language Processing](https://web.stanford.edu/~jurafsky/slp3/)
- [Content Moderation Best Practices](https://blog.google/technology/ai/ai-principles/)

---

This developer guide provides comprehensive information for working with the SocialConnect codebase. Keep it updated as the project evolves!
