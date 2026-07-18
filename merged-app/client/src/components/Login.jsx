import { useState } from "react";
import "./login_style.css";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api";

function Login({ closeLogin, handleLogin }) {
    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    const handleSubmit = async () => {

    try {

        if(isSignup){

    if(password !== confirmPassword){
        alert("Passwords do not match");
        return;
    }

    const response = await axios.post(
        `${API_BASE}/auth/register`,
        {
            name,
            email,
            password
        }
    );

    alert(response.data.message);

    // Clear signup fields
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    // Switch back to login page
    setIsSignup(false);

}
        else {

                const response = await axios.post(
                    `${API_BASE}/auth/login`,
                    {
                        email,
                        password
                    }
                );

                localStorage.setItem(
                    "token",
                    response.data.token
                );

                handleLogin(response.data.user);

                alert(response.data.message);
            }


    } catch(error){

        alert(
            error.response?.data?.message ||
            "Something went wrong"
        );

    }

};
    
    return (
        <div className="login-overlay">
            <div className="login-box">

                <button className="close-btn" onClick={closeLogin}>
                    &times;
                </button>

                <h2>
                    {isSignup ? "Create your Pixelshow Account" : "Sign in to Pixelshow"}
                </h2>

                <p className="welcome">
                    {isSignup
                        ? "Create your account to continue"
                        : "Welcome back! Please sign in to continue"}
                </p>

                <button className="google-btn">
                    <span>G</span>
                    Continue with Google
                </button>

                <div className="or">
                    <span></span>
                    <p>or</p>
                    <span></span>
                </div>

                {isSignup && (
                    <>
                        <label>Full Name</label>
                       <input
type="text"
placeholder="Enter your full name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>
                    </>
                )}

                <label>Email address</label>
               <input
type="email"
placeholder="Enter your email address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

                <label>Password</label>
                 <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            />

                {isSignup && (
                    <>
                        <label>Confirm Password</label>
                       <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e)=>setConfirmPassword(e.target.value)}
                        />
                    </>
                )}

                <button 
                className="continue-btn"
                onClick={handleSubmit}
                >                    {isSignup ? "Sign Up ▶" : "Continue ▶"}
                </button>

                <div className="signup">
                    {isSignup ? (
                        <>
                            Already have an account?
                            <b onClick={() => setIsSignup(false)}>
                                Sign in
                            </b>
                        </>
                    ) : (
                        <>
                            Don't have an account?
                            <b onClick={() => setIsSignup(true)}>
                                Sign up
                            </b>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Login;