import { useState } from 'react';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [gender, setGender] = useState("male");
    const [isLogin, setIsLogin] = useState(true); // Toggle between login/signup

    const handleLogin = () => {
        // Add your login logic here
        console.log("Login attempted with:", { username, password });
    };

    const handleSignUp = () => {
        // Add your signup logic here
        console.log("Sign up attempted with:", { firstName, lastName, gender, username, password });
    };

    return (
        <div>
            {/* Conditional Rendering based on isLogin state */}
            {isLogin ? (
                /* Login Form */
                <div>
                    <div>
                        <h1>LOGIN PAGE</h1>
                    </div>
                    <div>
                        <label>Username: </label> 
                        <input 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            type="text"
                            placeholder="User Name" 
                        />
                    </div>
                    <div>
                        <label>Password: </label> 
                        <input 
                            value={password}  
                            onChange={(e) => setPassword(e.target.value)} 
                            type="password" 
                            placeholder="Password" 
                        />
                    </div>
                    <div>
                        <button onClick={handleLogin}>Login</button>
                        
                    </div>
                    <span>Don't have an account? </span>
                    <button onClick={() => setIsLogin(false)}>Sign Up</button>
                </div>
            ) : (
                /* Sign Up Form */
                <div>
                    <h1>Create an Account</h1>
                    <div>
                        <label>First Name: </label> 
                        <input 
                            type="text" 
                            placeholder="Enter your First Name" 
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Last Name: </label> 
                        <input 
                            type="text" 
                            placeholder="Enter your Last Name" 
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Username: </label> 
                        <input 
                            type="text" 
                            placeholder="Enter your Username" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Password: </label> 
                        <input 
                            type="password" 
                            placeholder="Enter your Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Gender:</label>
                        <select value={gender} onChange={(e) => setGender(e.target.value)}>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                    <div>
                        <button onClick={handleSignUp}>Sign Up</button>
                    </div>
                    <span>Already have an account? </span>
                    <button onClick={() => setIsLogin(true)}>Login</button>
                </div>
            )}
        </div>
    );
}

export default Login;