# React Course Content: React Router, Axios, and React Toast

## Table of Contents
1. [React Router](#react-router)
2. [Axios](#axios)
3. [React Toast](#react-toast)

---

## React Router

### What is React Router?

**React Router** is the standard routing library for React applications. It enables navigation between different views/pages in a single-page application (SPA) without refreshing the browser.

### Key Concepts

- **Routing**: Mapping URLs to components
- **Navigation**: Moving between routes programmatically or via links
- **Dynamic Routes**: Routes with parameters
- **Nested Routes**: Routes within routes
- **Protected Routes**: Routes that require authentication

---

### Installation

```bash
npm install react-router-dom
```

For the latest version (v6):
```bash
npm install react-router-dom@6
```

---

### Basic Setup

**App.js:**
```jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

**Key Components:**
- `BrowserRouter`: Wrapper component that provides routing context
- `Routes`: Container for all Route components
- `Route`: Defines a path and the component to render

---

### Navigation with Link

Use `Link` component instead of `<a>` tags to prevent page refresh:

```jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;
```

---

### NavLink for Active Styling

`NavLink` is like `Link` but can style itself based on active state:

```jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? "active-link" : ""}
      >
        Home
      </NavLink>
      
      <NavLink 
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'blue',
          fontWeight: isActive ? 'bold' : 'normal'
        })}
      >
        About
      </NavLink>
    </nav>
  );
}

export default Navigation;
```

---

### Dynamic Routes (URL Parameters)

**App.js:**
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserProfile from './pages/UserProfile';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/user/:userId" element={<UserProfile />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**UserProfile.js:**
```jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Fetch user data using userId
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h1>User Profile</h1>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}

export default UserProfile;
```

---

### Programmatic Navigation

Use `useNavigate` hook to navigate programmatically:

```jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Perform login logic
    
    // Navigate to dashboard after successful login
    navigate('/dashboard');
    
    // Navigate with state
    navigate('/dashboard', { state: { from: 'login' } });
    
    // Navigate back
    navigate(-1);
    
    // Replace current entry (no back button)
    navigate('/dashboard', { replace: true });
  };

  return (
    <form onSubmit={handleLogin}>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginPage;
```

---

### Nested Routes

**App.js:**
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**Dashboard.js:**
```jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <Link to="/dashboard/profile">Profile</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </nav>
      
      {/* Child routes render here */}
      <Outlet />
    </div>
  );
}

export default Dashboard;
```

---

### 404 Not Found Page

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* Catch all unmatched routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Go Home</Link>
    </div>
  );
}
```

---

### Protected Routes

```jsx
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('token');
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Usage in App.js
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
```

---

### Query Parameters

```jsx
import { useSearchParams } from 'react-router-dom';

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const query = searchParams.get('q');
  const category = searchParams.get('category');

  const handleSearch = (newQuery) => {
    setSearchParams({ q: newQuery, category: 'all' });
  };

  return (
    <div>
      <h1>Search Results for: {query}</h1>
      <p>Category: {category}</p>
      <button onClick={() => handleSearch('react')}>
        Search React
      </button>
    </div>
  );
}

// Access via URL: /search?q=javascript&category=tutorials
```

---

### useLocation Hook

```jsx
import { useLocation } from 'react-router-dom';

function CurrentPath() {
  const location = useLocation();

  return (
    <div>
      <p>Current Path: {location.pathname}</p>
      <p>Search: {location.search}</p>
      <p>Hash: {location.hash}</p>
      <p>State: {JSON.stringify(location.state)}</p>
    </div>
  );
}
```

---

### Complete Example: Multi-Page App

**App.js:**
```jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

**Layout.js:**
```jsx
import React from 'react';
import { Outlet, Link } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <header>
        <nav style={{ padding: '20px', backgroundColor: '#333' }}>
          <Link to="/" style={{ color: 'white', margin: '0 10px' }}>Home</Link>
          <Link to="/about" style={{ color: 'white', margin: '0 10px' }}>About</Link>
          <Link to="/products" style={{ color: 'white', margin: '0 10px' }}>Products</Link>
          <Link to="/contact" style={{ color: 'white', margin: '0 10px' }}>Contact</Link>
        </nav>
      </header>
      
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
      
      <footer style={{ padding: '20px', backgroundColor: '#f0f0f0', marginTop: '40px' }}>
        <p>&copy; 2025 My App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
```

---

## Axios

### What is Axios?

**Axios** is a popular Promise-based HTTP client for making API requests in JavaScript. It works in both browser and Node.js environments and provides a simple, elegant API for HTTP operations.

### Why Use Axios?

- **Clean Syntax**: Simpler than native fetch API
- **Automatic JSON Transformation**: Converts response data automatically
- **Request/Response Interceptors**: Modify requests/responses globally
- **Error Handling**: Better error handling
- **Request Cancellation**: Cancel requests when needed
- **Browser Support**: Works with older browsers

---

### Installation

```bash
npm install axios
```

---

### Basic GET Request

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
```

---

### Async/Await with Axios

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        setPosts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching posts:', error);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading posts...</div>;

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
```

---

### POST Request

```jsx
import React, { useState } from 'react';
import axios from 'axios';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
          title: title,
          body: body,
          userId: 1
        }
      );

      console.log('Created:', response.data);
      setMessage('Post created successfully!');
      setTitle('');
      setBody('');
    } catch (error) {
      setMessage('Error creating post: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <textarea
            placeholder="Body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default CreatePost;
```

---

### PUT Request (Update)

```jsx
import React, { useState } from 'react';
import axios from 'axios';

function UpdatePost({ postId }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    
    try {
      const response = await axios.put(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          id: postId,
          title: title,
          body: 'Updated body',
          userId: 1
        }
      );
      
      console.log('Updated:', response.data);
      alert('Post updated successfully!');
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New title"
      />
      <button onClick={handleUpdate} disabled={loading}>
        {loading ? 'Updating...' : 'Update Post'}
      </button>
    </div>
  );
}

export default UpdatePost;
```

---

### DELETE Request

```jsx
import React, { useState } from 'react';
import axios from 'axios';

function DeletePost({ postId, onDelete }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    setLoading(true);

    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${postId}`);
      alert('Post deleted successfully!');
      onDelete(postId);
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleDelete} disabled={loading}>
      {loading ? 'Deleting...' : 'Delete'}
    </button>
  );
}

export default DeletePost;
```

---

### Axios Configuration

**Create a base instance with default config:**

```jsx
// api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
```

**Usage:**
```jsx
import api from './api/axios';

// Now you can use shorter URLs
api.get('/users')
  .then(response => console.log(response.data));

api.post('/posts', { title: 'New Post' })
  .then(response => console.log(response.data));
```

---

### Request Interceptors

Add authentication tokens or modify requests:

```jsx
import axios from 'axios';

// Add a request interceptor
axios.interceptors.request.use(
  (config) => {
    // Add auth token to every request
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log('Request sent:', config);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
```

---

### Response Interceptors

Handle responses globally:

```jsx
import axios from 'axios';

// Add a response interceptor
axios.interceptors.response.use(
  (response) => {
    // Transform response data
    console.log('Response received:', response);
    return response;
  },
  (error) => {
    // Handle errors globally
    if (error.response) {
      // Server responded with error status
      switch (error.response.status) {
        case 401:
          console.log('Unauthorized - redirecting to login');
          window.location.href = '/login';
          break;
        case 404:
          console.log('Resource not found');
          break;
        case 500:
          console.log('Server error');
          break;
        default:
          console.log('Error:', error.response.status);
      }
    } else if (error.request) {
      // Request made but no response
      console.log('No response received:', error.request);
    } else {
      // Error in request setup
      console.log('Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);
```

---

### Complete Axios Setup

**api/client.js:**
```jsx
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

**services/userService.js:**
```jsx
import apiClient from '../api/client';

export const userService = {
  getAllUsers: async () => {
    const response = await apiClient.get('/users');
    return response.data;
  },

  getUserById: async (id) => {
    const response = await apiClient.get(`/users/${id}`);
    return response.data;
  },

  createUser: async (userData) => {
    const response = await apiClient.post('/users', userData);
    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await apiClient.put(`/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await apiClient.delete(`/users/${id}`);
    return response.data;
  }
};
```

**Component usage:**
```jsx
import React, { useState, useEffect } from 'react';
import { userService } from './services/userService';

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    try {
      await userService.deleteUser(userId);
      setUsers(users.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Users</h2>
      {users.map(user => (
        <div key={user.id}>
          <span>{user.name}</span>
          <button onClick={() => handleDelete(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default UserManagement;
```

---

### Error Handling Best Practices

```jsx
import React, { useState } from 'react';
import axios from 'axios';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get('https://api.example.com/data');
      setData(response.data);
    } catch (err) {
      if (err.response) {
        // Server responded with error status
        setError(`Server Error: ${err.response.status} - ${err.response.data.message}`);
      } else if (err.request) {
        // Request made but no response
        setError('Network Error: No response from server');
      } else {
        // Error in request setup
        setError(`Error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={fetchData} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch Data'}
      </button>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default DataFetcher;
```

---

## React Toast

### What is React Toast?

**React Toast** (commonly react-toastify) is a library for displaying toast notifications in React applications. Toast notifications are non-intrusive messages that appear temporarily to inform users about actions, errors, or success messages.

---

### Installation

```bash
npm install react-toastify
```

---

### Basic Setup

**App.js:**
```jsx
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const notify = () => {
    toast("Hello, this is a toast notification!");
  };

  return (
    <div>
      <button onClick={notify}>Show Toast</button>
      <ToastContainer />
    </div>
  );
}

export default App;
```

**Key Components:**
- `ToastContainer`: The container where toasts will appear (add once in your app)
- `toast()`: Function to trigger notifications

---

### Toast Types

```jsx
import { toast } from 'react-toastify';

function ToastExamples() {
  const showSuccess = () => {
    toast.success("Operation successful!", {
      position: "top-right"
    });
  };

  const showError = () => {
    toast.error("Something went wrong!", {
      position: "top-right"
    });
  };

  const showWarning = () => {
    toast.warning("Warning message!", {
      position: "top-center"
    });
  };

  const showInfo = () => {
    toast.info("Information message!", {
      position: "bottom-left"
    });
  };

  const showDefault = () => {
    toast("Default message!", {
      position: "bottom-right"
    });
  };

  return (
    <div>
      <button onClick={showSuccess}>Success Toast</button>
      <button onClick={showError}>Error Toast</button>
      <button onClick={showWarning}>Warning Toast</button>
      <button onClick={showInfo}>Info Toast</button>
      <button onClick={showDefault}>Default Toast</button>
    </div>
  );
}

export default ToastExamples;
```

---

### Toast Positions

Available positions:
- `top-left`
- `top-center`
- `top-right`
- `bottom-left`
- `bottom-center`
- `bottom-right`

```jsx
toast.success("Top Right!", { position: "top-right" });
toast.error("Bottom Left!", { position: "bottom-left" });
```

---

### Toast Options

```jsx
toast.success("Custom Toast", {
  position: "top-right",
  autoClose: 5000,        // Auto close after 5 seconds
  hideProgressBar: false, // Show progress bar
  closeOnClick: true,     // Close on click
  pauseOnHover: true,     // Pause timer on hover
  draggable: true,        // Allow drag to dismiss
  progress: undefined,    // Custom progress
  theme: "light",         // "light", "dark", "colored"
});
```

---

### Global Configuration

Configure ToastContainer with default options:

```jsx
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {/* Your app components */}
    </div>
  );
}

export default App;
```

---

### Custom Styling

**Method 1: Inline Styles**
```jsx
toast.success("Styled Toast", {
  style: {
    background: '#333',
    color: '#fff',
  }
});
```

**Method 2: Custom CSS Class**
```jsx
// Custom.css
.custom-toast {
  background: linear-gradient(to right, #00b09b, #96c93d);
  color: white;
}

// Component
toast.success("Custom Styled Toast", {
  className: 'custom-toast'
});
```

**Method 3: Theme**
```jsx
toast.success("Colored Theme", {
  theme: "colored"
});

toast.error("Dark Theme", {
  theme: "dark"
});
```

---

### Toast with Custom Content

```jsx
import { toast } from 'react-toastify';

function CustomToastContent() {
  const showCustomToast = () => {
    toast(
      <div>
        <h4>Custom Title</h4>
        <p>This is custom content</p>
        <button onClick={() => console.log('Clicked')}>
          Action
        </button>
      </div>,
      {
        position: "top-center"
      }
    );
  };

  return (
    <button onClick={showCustomToast}>Show Custom Toast</button>
  );
}

export default CustomToastContent;
```

---

### Promise-based Toasts

Perfect for async operations:

```jsx
import { toast } from 'react-toastify';
import axios from 'axios';

function PromiseToast() {
  const handleSave = () => {
    const savePromise = axios.post('https://api.example.com/save', {
      data: 'example'
    });

    toast.promise(
      savePromise,
      {
        pending: 'Saving data...',
        success: 'Data saved successfully! 👌',
        error: 'Failed to save data 🤯'
      }
    );
  };

  return (
    <button onClick={handleSave}>Save Data</button>
  );
}

export default PromiseToast;
```

---

### Dismissing Toasts

```jsx
import { toast } from 'react-toastify';

function DismissToast() {
  const showPersistentToast = () => {
    const toastId = toast.info("This toast won't auto-close", {
      autoClose: false
    });

    // Dismiss after 5 seconds manually
    setTimeout(() => {
      toast.dismiss(toastId);
    }, 5000);
  };

  const dismissAll = () => {
    toast.dismiss(); // Dismiss all toasts
  };

  return (
    <div>
      <button onClick={showPersistentToast}>Show Persistent</button>
      <button onClick={dismissAll}>Dismiss All</button>
    </div>
  );
}

export default DismissToast;
```

---

### Update Existing Toast

```jsx
import { toast } from 'react-toastify';

function UpdateToast() {
  const handleUpdate = () => {
    const toastId = toast.loading("Processing...");

    setTimeout(() => {
      toast.update(toastId, {
        render: "Process completed!",
        type: "success",
        isLoading: false,
        autoClose: 3000
      });
    }, 3000);
  };

  return (
    <button onClick={handleUpdate}>Process with Update</button>
  );
}

export default UpdateToast;
```

---

### Complete Example: Form with Axios and Toast

```jsx
import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email) {
      toast.error("Please fill in all required fields!");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Submitting form...");

    try {
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/users',
        formData
      );

      // Update loading toast to success
      toast.update(toastId, {
        render: "User created successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000
      });

      // Reset form
      setFormData({ name: '', email: '', phone: '' });

      console.log('Response:', response.data);
    } catch (error) {
      // Update loading toast to error
      toast.update(toastId, {
        render: "Failed to create user: " + error.message,
        type: "error",
        isLoading: false,
        autoClose: 5000
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </div>
  );
}

export default UserForm;
```

---

### Integration: Router + Axios + Toast

**Complete App Example:**

```jsx
// App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import Users from './pages/Users';
import CreateUser from './pages/CreateUser';
import UserDetail from './pages/UserDetail';

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ padding: '20px', backgroundColor: '#333' }}>
          <Link to="/" style={{ color: 'white', margin: '0 15px' }}>Home</Link>
          <Link to="/users" style={{ color: 'white', margin: '0 15px' }}>Users</Link>
          <Link to="/create-user" style={{ color: 'white', margin: '0 15px' }}>Create User</Link>
        </nav>

        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/create-user" element={<CreateUser />} />
          </Routes>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
```

```jsx
// pages/Users.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data);
      toast.success('Users loaded successfully!');
    } catch (error) {
      toast.error('Failed to load users: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${userId}`);
      setUsers(users.filter(u => u.id !== userId));
      toast.success('User deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete user: ' + error.message);
    }
  };

  if (loading) return <div>Loading users...</div>;

  return (
    <div>
      <h1>Users List</h1>
      <div>
        {users.map(user => (
          <div key={user.id} style={{ 
            border: '1px solid #ddd', 
            padding: '15px', 
            margin: '10px 0',
            borderRadius: '5px'
          }}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <Link to={`/users/${user.id}`}>
              <button style={{ marginRight: '10px' }}>View Details</button>
            </Link>
            <button onClick={() => handleDelete(user.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
```

```jsx
// pages/UserDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
      setUser(response.data);
    } catch (error) {
      toast.error('Failed to load user details');
      navigate('/users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading user details...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div style={{ maxWidth: '600px' }}>
      <h1>User Details</h1>
      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
        <h2>{user.name}</h2>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        
        <h3>Address</h3>
        <p>{user.address.street}, {user.address.suite}</p>
        <p>{user.address.city}, {user.address.zipcode}</p>
        
        <h3>Company</h3>
        <p><strong>Name:</strong> {user.company.name}</p>
        <p><strong>Catchphrase:</strong> {user.company.catchPhrase}</p>
      </div>
      
      <button onClick={() => navigate('/users')} style={{ marginTop: '20px' }}>
        Back to Users
      </button>
    </div>
  );
}

export default UserDetail;
```

```jsx
// pages/CreateUser.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function CreateUser() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const toastId = toast.loading("Creating user...");

    try {
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/users',
        formData
      );

      toast.update(toastId, {
        render: "User created successfully!",
        type: "success",
        isLoading: false,
        autoClose: 2000
      });

      setTimeout(() => {
        navigate('/users');
      }, 2000);
    } catch (error) {
      toast.update(toastId, {
        render: "Failed to create user: " + error.message,
        type: "error",
        isLoading: false,
        autoClose: 5000
      });
    }
  };

  return (
    <div style={{ maxWidth: '500px' }}>
      <h1>Create New User</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Name *</label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Email *</label><br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Phone</label><br />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Website</label><br />
          <input
            type="url"
            name="website"
            value={formData.website}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <button type="submit" style={{ padding: '10px 20px', marginRight: '10px' }}>
          Create User
        </button>
        <button type="button" onClick={() => navigate('/users')}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default CreateUser;
```

---

## Best Practices

### React Router
1. Use `BrowserRouter` for web apps (cleaner URLs)
2. Organize routes hierarchically
3. Use lazy loading for large apps: `const Home = lazy(() => import('./Home'))`
4. Implement proper 404 pages
5. Use protected routes for authentication
6. Keep route definitions in a separate config file for large apps

### Axios
1. Create a centralized API client with interceptors
2. Handle errors consistently across your app
3. Use environment variables for API base URLs
4. Implement request/response logging in development
5. Cancel requests when components unmount
6. Use proper HTTP methods (GET, POST, PUT, DELETE)
7. Organize API calls in service files

### React Toast
1. Configure ToastContainer once at the app root
2. Use appropriate toast types (success, error, warning, info)
3. Keep toast messages concise and clear
4. Use promise toasts for async operations
5. Configure appropriate autoClose times
6. Use themed toasts for consistency
7. Don't overwhelm users with too many toasts

---

## Practice Exercises

### Exercise 1: React Router
Create a blog application with:
- Home page listing all blog posts
- Individual post detail pages (dynamic routes)
- Create new post page
- About page
- Navigation menu with active link styling

### Exercise 2: Axios
Build a TODO application that:
- Fetches todos from JSONPlaceholder API
- Allows creating new todos (POST)
- Allows updating todo status (PUT)
- Allows deleting todos (DELETE)
- Handles all errors appropriately

### Exercise 3: React Toast
Enhance the TODO app with:
- Success toast when todo is created
- Error toast if API call fails
- Loading toast during API operations
- Warning toast for confirmations
- Promise-based toasts for async operations

### Exercise 4: Complete Integration
Build a student management system that combines all three:
- Router: Different pages (list, create, edit, details)
- Axios: CRUD operations with API
- Toast: User feedback for all operations
- Include authentication (login/logout with protected routes)

---

**End of Course Content**
