# React Course Content: Props and useEffect

## Table of Contents
1. [Props in React](#props-in-react)
2. [useEffect Hook](#useeffect-hook)

---

## Props in React

### What are Props?

**Props** (short for "properties") are arguments passed into React components. They are similar to function parameters and are used to pass data from parent components to child components.

### Key Characteristics of Props

- **Read-only**: Props are immutable. A component cannot modify its own props.
- **Unidirectional Data Flow**: Data flows from parent to child components only.
- **Any Data Type**: Props can be strings, numbers, arrays, objects, functions, or even other components.

---

### Basic Props Example

**Parent Component:**
```jsx
import React from 'react';
import Greeting from './Greeting';

function App() {
  return (
    <div>
      <Greeting name="Alice" age={25} />
      <Greeting name="Bob" age={30} />
    </div>
  );
}

export default App;
```

**Child Component (Greeting.js):**
```jsx
import React from 'react';

function Greeting(props) {
  return (
    <div>
      <h2>Hello, {props.name}!</h2>
      <p>You are {props.age} years old.</p>
    </div>
  );
}

export default Greeting;
```

---

### Props Destructuring

You can destructure props for cleaner code:

```jsx
function Greeting({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}
```

---

### Default Props

You can set default values for props:

**Method 1: Default Parameters**
```jsx
function Greeting({ name = "Guest", age = 0 }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}
```

**Method 2: defaultProps**
```jsx
function Greeting({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}

Greeting.defaultProps = {
  name: "Guest",
  age: 0
};
```

---

### Passing Different Types of Props

**1. String Props:**
```jsx
<Component title="Hello World" />
```

**2. Number Props:**
```jsx
<Component count={42} />
```

**3. Boolean Props:**
```jsx
<Component isActive={true} />
{/* Shorthand for true */}
<Component isActive />
```

**4. Array Props:**
```jsx
<Component items={['apple', 'banana', 'orange']} />
```

**5. Object Props:**
```jsx
<Component user={{ name: 'John', email: 'john@example.com' }} />
```

**6. Function Props:**
```jsx
<Component onClick={() => console.log('Clicked!')} />
```

---

### Props.children

The special `children` prop allows you to pass components or elements between opening and closing tags:

```jsx
function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

// Usage
<Card>
  <h2>Card Title</h2>
  <p>Card content goes here</p>
</Card>
```

---

### Practical Example: Student Card Component

**StudentCard.js:**
```jsx
import React from 'react';

function StudentCard({ name, age, grade, subjects, onViewDetails }) {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '20px', 
      margin: '10px',
      borderRadius: '8px'
    }}>
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Grade: {grade}</p>
      <div>
        <strong>Subjects:</strong>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </div>
      <button onClick={() => onViewDetails(name)}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;
```

**App.js:**
```jsx
import React from 'react';
import StudentCard from './StudentCard';

function App() {
  const students = [
    {
      name: 'Alice Johnson',
      age: 20,
      grade: 'A',
      subjects: ['Math', 'Physics', 'Computer Science']
    },
    {
      name: 'Bob Smith',
      age: 21,
      grade: 'B+',
      subjects: ['Chemistry', 'Biology', 'English']
    }
  ];

  const handleViewDetails = (studentName) => {
    alert(`Viewing details for ${studentName}`);
  };

  return (
    <div>
      <h1>Student List</h1>
      {students.map((student, index) => (
        <StudentCard
          key={index}
          name={student.name}
          age={student.age}
          grade={student.grade}
          subjects={student.subjects}
          onViewDetails={handleViewDetails}
        />
      ))}
    </div>
  );
}

export default App;
```

---

### Props Best Practices

1. **Use Descriptive Names**: Choose clear, meaningful prop names.
2. **Keep Components Simple**: Don't pass too many props; consider component composition.
3. **Validate Props**: Use PropTypes or TypeScript for type checking.
4. **Avoid Prop Drilling**: For deeply nested components, consider Context API or state management.

**PropTypes Example:**
```jsx
import PropTypes from 'prop-types';

function Greeting({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}

Greeting.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired
};

export default Greeting;
```

---

## useEffect Hook

### What is useEffect?

**useEffect** is a React Hook that lets you perform side effects in function components. Side effects include:
- Data fetching
- Subscriptions
- Manually changing the DOM
- Timers
- Logging

It serves the same purpose as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` in class components.

---

### Basic Syntax

```jsx
import { useEffect } from 'react';

useEffect(() => {
  // Side effect code here
  
  return () => {
    // Cleanup code (optional)
  };
}, [dependencies]);
```

**Parameters:**
1. **Effect Function**: The function containing your side effect logic
2. **Dependency Array**: Controls when the effect runs

---

### useEffect Variations

#### 1. Run on Every Render (No Dependency Array)

```jsx
import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Effect runs on every render');
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

#### 2. Run Once on Mount (Empty Dependency Array)

```jsx
import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
    console.log('Effect runs only once on mount');
    // Fetch data here
    fetchData();
  }, []); // Empty array means run once

  const fetchData = async () => {
    // API call logic
  };

  return <div>{data}</div>;
}
```

#### 3. Run When Dependencies Change

```jsx
import React, { useState, useEffect } from 'react';

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    console.log('Effect runs when searchTerm changes');
    if (searchTerm) {
      // Perform search
      performSearch(searchTerm);
    }
  }, [searchTerm]); // Runs when searchTerm changes

  const performSearch = (term) => {
    // Search logic
  };

  return (
    <div>
      <input 
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <div>{/* Display results */}</div>
    </div>
  );
}
```

---

### Cleanup Function

The cleanup function is returned from useEffect and runs before the component unmounts or before the effect runs again.

```jsx
import React, { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(interval);
      console.log('Timer cleaned up');
    };
  }, []);

  return <div>Seconds: {seconds}</div>;
}
```

---

### Practical Examples

#### Example 1: Document Title Update

```jsx
import React, { useState, useEffect } from 'react';

function PageTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default PageTitle;
```

#### Example 2: Fetching Data

```jsx
import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
```

#### Example 3: Window Event Listener

```jsx
import React, { useState, useEffect } from 'react';

function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div>
      <p>Window Width: {windowSize.width}px</p>
      <p>Window Height: {windowSize.height}px</p>
    </div>
  );
}

export default WindowSize;
```

#### Example 4: Local Storage Sync

```jsx
import React, { useState, useEffect } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input }]);
      setInput('');
    }
  };

  return (
    <div>
      <h2>Todo List</h2>
      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
```

#### Example 5: Multiple useEffect Hooks

```jsx
import React, { useState, useEffect } from 'react';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  // Fetch user data
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  // Fetch posts when user is loaded
  useEffect(() => {
    if (user) {
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`)
        .then(res => res.json())
        .then(data => setPosts(data));
    }
  }, [user]);

  // Log when posts change
  useEffect(() => {
    console.log('Posts updated:', posts.length);
  }, [posts]);

  if (!user) return <div>Loading user...</div>;

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <h3>Your Posts ({posts.length})</h3>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
```

---

### Common useEffect Patterns

#### Debouncing Search Input

```jsx
import React, { useState, useEffect } from 'react';

function SearchWithDebounce() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  useEffect(() => {
    if (debouncedTerm) {
      console.log('Searching for:', debouncedTerm);
      // Perform API call here
    }
  }, [debouncedTerm]);

  return (
    <input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
    />
  );
}

export default SearchWithDebounce;
```

#### Async/Await with useEffect

```jsx
import React, { useState, useEffect } from 'react';

function AsyncDataFetch() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // Prevent state update if unmounted

    const fetchData = async () => {
      try {
        const response = await fetch('https://api.example.com/data');
        const result = await response.json();
        
        if (isMounted) {
          setData(result);
          setLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          console.error('Error:', error);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  return <div>{JSON.stringify(data)}</div>;
}

export default AsyncDataFetch;
```

---

### useEffect Best Practices

1. **Always Specify Dependencies**: Include all values from component scope that are used inside the effect.

2. **Avoid Infinite Loops**: Be careful with dependency arrays to prevent infinite re-renders.

3. **Clean Up Side Effects**: Always clean up subscriptions, timers, and event listeners.

4. **Separate Concerns**: Use multiple useEffect hooks for unrelated side effects.

5. **Handle Async Properly**: Create async functions inside useEffect, don't make useEffect async.

```jsx
// ❌ Wrong
useEffect(async () => {
  const data = await fetchData();
}, []);

// ✅ Correct
useEffect(() => {
  const loadData = async () => {
    const data = await fetchData();
  };
  loadData();
}, []);
```

6. **Prevent Memory Leaks**: Use cleanup functions and check if component is still mounted.

7. **Use ESLint Plugin**: Install `eslint-plugin-react-hooks` to catch dependency issues.

---

### Complete Example: Combining Props and useEffect

```jsx
// UserProfile.js
import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    setLoading(true);
    setError(null);

    const fetchUser = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );
        
        if (!response.ok) {
          throw new Error('User not found');
        }
        
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]); // Re-fetch when userId changes

  if (loading) return <div>Loading user profile...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No user selected</div>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd' }}>
      <h2>{user.name}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <div>
        <h3>Address</h3>
        <p>{user.address.street}, {user.address.city}</p>
      </div>
    </div>
  );
}

export default UserProfile;
```

```jsx
// App.js
import React, { useState } from 'react';
import UserProfile from './UserProfile';

function App() {
  const [selectedUserId, setSelectedUserId] = useState(1);

  return (
    <div>
      <h1>User Profile Viewer</h1>
      <div>
        <label>Select User ID: </label>
        <select 
          value={selectedUserId} 
          onChange={(e) => setSelectedUserId(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map(id => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
      </div>
      <UserProfile userId={selectedUserId} />
    </div>
  );
}

export default App;
```

---

## Summary

### Props
- Pass data from parent to child components
- Immutable and read-only
- Can be any data type including functions
- Use destructuring for cleaner code
- Validate with PropTypes or TypeScript

### useEffect
- Handle side effects in function components
- Runs after render by default
- Control execution with dependency array
- Clean up with return function
- Use multiple effects for separation of concerns

---

## Practice Exercises

### Exercise 1: Props
Create a `ProductCard` component that receives props for product name, price, image URL, and a "Add to Cart" function. Display the product information and call the function when the button is clicked.

### Exercise 2: useEffect
Create a countdown timer component that starts from a given number and decrements every second. Use useEffect to manage the timer and clean it up when the component unmounts.

### Exercise 3: Combined
Build a weather app where:
- Parent component has a city selector (dropdown)
- Child component receives the selected city as a prop
- useEffect fetches weather data when the city changes
- Display loading, error, and success states

---

**End of Course Content**


