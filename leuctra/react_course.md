# Complete React.js Course

## Module 1: Introduction to React

### What is React?
React is a JavaScript library for building user interfaces, created by Facebook. It allows you to build complex UIs from small, isolated pieces of code called "components."

### Key Concepts
- **Component-Based Architecture**: Build encapsulated components that manage their own state
- **Declarative**: Design simple views for each state in your application
- **Learn Once, Write Anywhere**: Can be used for web, mobile (React Native), and more

### Setting Up Your Environment
- Install Node.js and npm
- Create React App: `npx create-react-app my-app`
- Understanding the project structure
- Running your first React app: `npm start`

## Module 2: JSX and Components

### JSX Basics
JSX is a syntax extension for JavaScript that looks similar to HTML.

```javascript
const element = <h1>Hello, World!</h1>;
```

**Key Rules:**
- Use `className` instead of `class`
- Use `camelCase` for attributes (onClick, onChange)
- Self-closing tags must end with `/>`
- Wrap multiple elements in a parent element or Fragment

### Functional Components
Modern React uses functional components as the primary way to build UIs.

```javascript
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}
```

### Importing and Exporting
- Default exports: `export default MyComponent`
- Named exports: `export { Component1, Component2 }`

## Module 3: Props

### Understanding Props
Props (properties) are how you pass data from parent to child components.

```javascript
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Usage
<Greeting name="Alice" />
```

### Props Best Practices
- Props are read-only (immutable)
- Destructure props for cleaner code
- Use default props when needed
- Pass functions as props for child-to-parent communication

### Children Prop
Special prop that allows you to pass components as data.

```javascript
function Card({ children }) {
  return <div className="card">{children}</div>;
}
```

## Module 4: State Management

### useState Hook
The most basic hook for adding state to functional components.

```javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

### State Rules
- State is local and encapsulated
- Never modify state directly, always use setter function
- State updates may be asynchronous
- State updates are merged

### Multiple State Variables
You can use multiple useState hooks in a single component.

## Module 5: Event Handling

### Handling Events
React events are named using camelCase and pass functions as handlers.

```javascript
function handleClick(e) {
  e.preventDefault();
  console.log('Button clicked!');
}

<button onClick={handleClick}>Click me</button>
```

### Common Events
- onClick
- onChange
- onSubmit
- onMouseEnter/onMouseLeave
- onKeyDown/onKeyUp

### Passing Arguments to Event Handlers
```javascript
<button onClick={() => handleClick(id)}>Delete</button>
```

## Module 6: Conditional Rendering

### Different Approaches

**If/Else:**
```javascript
if (isLoggedIn) {
  return <UserDashboard />;
} else {
  return <LoginForm />;
}
```

**Ternary Operator:**
```javascript
{isLoggedIn ? <UserDashboard /> : <LoginForm />}
```

**Logical AND (&&):**
```javascript
{hasMessages && <MessageList />}
```

## Module 7: Lists and Keys

### Rendering Lists
Use `map()` to transform arrays into lists of elements.

```javascript
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

### Keys
- Keys help React identify which items have changed
- Use unique, stable IDs
- Avoid using array indices as keys when order may change

## Module 8: Forms and Controlled Components

### Controlled Components
Form elements whose values are controlled by React state.

```javascript
function LoginForm() {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email:', email);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

### Form Elements
- Text inputs
- Textareas
- Select dropdowns
- Checkboxes
- Radio buttons

## Module 9: useEffect Hook

### Side Effects
useEffect lets you perform side effects in functional components.

```javascript
import { useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); // Dependency array
}
```

### Common Use Cases
- Fetching data from APIs
- Setting up subscriptions
- Manually changing the DOM
- Setting up timers

### Cleanup Functions
Return a function from useEffect to clean up.

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);
  
  return () => clearInterval(timer);
}, []);
```

### Dependency Array
- Empty array `[]`: Runs once on mount
- No array: Runs after every render
- With dependencies `[dep1, dep2]`: Runs when dependencies change

## Module 10: Custom Hooks

### Creating Custom Hooks
Extract component logic into reusable functions.

```javascript
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);
  
  return { data, loading };
}

// Usage
function MyComponent() {
  const { data, loading } = useFetch('/api/users');
}
```

### Custom Hook Rules
- Name must start with "use"
- Can call other hooks
- Share stateful logic, not state itself

## Module 11: Context API

### When to Use Context
Context provides a way to pass data through the component tree without having to pass props down manually at every level.

### Creating and Using Context

```javascript
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Current theme: {theme}
    </button>
  );
}
```

### Context Best Practices
- Don't overuse context
- Split contexts by concern
- Combine with useReducer for complex state

## Module 12: useReducer Hook

### Complex State Logic
useReducer is an alternative to useState for managing complex state.

```javascript
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </div>
  );
}
```

## Module 13: React Router

### Setting Up Routing
React Router enables navigation between different views.

```javascript
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Key Concepts
- BrowserRouter: Wraps your app
- Routes and Route: Define route configuration
- Link: Navigation without page reload
- useNavigate: Programmatic navigation
- useParams: Access URL parameters

## Module 14: Performance Optimization

### React.memo
Prevent unnecessary re-renders of components.

```javascript
const MemoizedComponent = React.memo(function MyComponent(props) {
  return <div>{props.value}</div>;
});
```

### useMemo
Memoize expensive calculations.

```javascript
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
```

### useCallback
Memoize callback functions.

```javascript
const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

### Code Splitting
Use React.lazy and Suspense for lazy loading.

```javascript
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

## Module 15: Working with APIs

### Fetching Data

```javascript
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetch('https://api.example.com/users')
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch');
        return response.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <ul>
      {users.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

### Using Async/Await

```javascript
useEffect(() => {
  async function fetchData() {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setData(data);
    } catch (error) {
      setError(error);
    }
  }
  
  fetchData();
}, [url]);
```

## Module 16: Error Boundaries

### Handling Errors
Error boundaries catch JavaScript errors in component tree.

```javascript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.log('Error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>
```

## Module 17: Testing

### Testing Library Basics
React Testing Library focuses on testing components from a user's perspective.

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('increments counter', () => {
  render(<Counter />);
  
  const button = screen.getByText('Increment');
  fireEvent.click(button);
  
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

### Common Testing Patterns
- Rendering components
- Finding elements
- Simulating user interactions
- Testing async behavior
- Mocking API calls

## Module 18: Best Practices

### Project Structure
```
src/
  components/
    common/
    features/
  hooks/
  context/
  utils/
  services/
  App.js
  index.js
```

### Code Quality
- Use ESLint and Prettier
- Follow consistent naming conventions
- Keep components small and focused
- Separate concerns (UI vs logic)
- Write meaningful prop names
- Add PropTypes or TypeScript

### State Management Guidelines
- Keep state as local as possible
- Lift state up when necessary
- Use Context for global state
- Consider external libraries (Redux, Zustand) for complex apps

### Performance Tips
- Avoid inline function definitions in JSX
- Use keys properly in lists
- Lazy load routes and heavy components
- Optimize images and assets
- Use production build for deployment

## Module 19: Advanced Patterns

### Compound Components
Components that work together to form a complete UI.

```javascript
function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <div>
      {React.Children.map(children, (child, index) => {
        return React.cloneElement(child, {
          isActive: index === activeTab,
          onClick: () => setActiveTab(index)
        });
      })}
    </div>
  );
}
```

### Render Props
Share code between components using a prop whose value is a function.

### Higher-Order Components (HOCs)
Functions that take a component and return a new component.

### Portals
Render children into a DOM node outside the parent hierarchy.

```javascript
ReactDOM.createPortal(child, domNode)
```

## Module 20: Next Steps

### State Management Libraries
- Redux Toolkit
- Zustand
- Recoil
- MobX

### Styling Solutions
- Tailwind CSS
- Styled Components
- CSS Modules
- Emotion

### Frameworks Built on React
- Next.js (SSR, SSG)
- Gatsby (Static sites)
- Remix (Full-stack)

### Mobile Development
- React Native

### Additional Tools
- TypeScript for type safety
- React Query for data fetching
- Formik/React Hook Form for forms
- Storybook for component documentation

## Practice Projects

### Beginner
1. Todo List App
2. Weather App
3. Recipe Finder
4. Calculator

### Intermediate
1. E-commerce Product Catalog
2. Blog with routing
3. Movie Database with API
4. Chat Application

### Advanced
1. Social Media Dashboard
2. Real-time Collaboration Tool
3. Full-stack CRUD Application
4. Progressive Web App

## Resources

- Official React Documentation: https://react.dev
- React Beta Docs: Modern tutorials and guides
- freeCodeCamp React Course
- React subreddit: r/reactjs
- Dev.to React tutorials
- YouTube channels: Traversy Media, Web Dev Simplified, Fireship

Happy Learning! 🚀