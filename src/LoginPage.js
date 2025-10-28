import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // DUMMY LOGIN FUNCTION: Accepts any non-empty input for development
    const handleLogin = (e) => {
        e.preventDefault();

        // 1. Basic check to ensure fields are not empty
        if (!email.trim() || !password.trim()) {
            setError('Please enter your email and password.');
            return;
        }

        // 2. DUMMY SUCCESS LOGIC: If both fields have input, navigate.
        setError('');
        console.log(`Dummy Login successful for: ${email}`);
        
        // Simulating a brief network request delay for a better user experience
        setTimeout(() => {
            // In a real app, you would save an auth token here
            navigate('/upload');
        }, 500); 
    };

    return (
        // Main container takes up the entire viewport
        <div style={styles.container}>
            
            {/* Left side: Colorful, illustrative background */}
            <div style={styles.sidebar}>
                <h2 style={styles.sidebarTitle}>
                    Transcribe, Summarize, Succeed.
                </h2>
                <p style={styles.sidebarText}>
                    Your AI-powered assistant for generating smart meeting minutes instantly.
                </p>
            </div>

            {/* Right side: Login Form */}
            <div style={styles.contentArea}>
                <div style={styles.card}>
                    <h1 style={styles.mainTitle}>
                        Welcome Back
                    </h1>
                    <p style={styles.subText}>
                        Sign in to upload your audio file and generate minutes.
                    </p>
                    
                    <form onSubmit={handleLogin}>
                        {/* Email Input */}
                        <input 
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                            required
                        />

                        {/* Password Input */}
                        <input 
                            type="password"
                            placeholder="Password "
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                            required
                        />

                        {/* Error Message */}
                        {error && <p style={styles.errorText}>{error}</p>}
                        
                        {/* Login Button */}
                        <button 
                            type="submit"
                            style={styles.button}
                        >
                            Sign In
                        </button>
                    </form>

                    <p style={styles.footerText}>
                        Powered by AWS Services (S3, Transcribe, Lambda)
                    </p>
                </div>
            </div>
        </div>
    );
}

// --- CSS STYLES OBJECT ---

const styles = {
    container: {
        display: 'flex',
        height: '100vh', 
        width: '100vw',  
        margin: 0,
        fontFamily: 'Roboto, Arial, sans-serif', 
    },
    
    // LEFT SIDE - Colorful/Branding
    sidebar: {
        flex: 1, 
        backgroundColor: '#3b82f6', // Vibrant Blue
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '4px 0 10px rgba(0, 0, 0, 0.1)',
    },
    sidebarTitle: {
        fontSize: '2.5rem',
        marginBottom: '15px',
        fontWeight: 700,
        lineHeight: 1.2,
    },
    sidebarText: {
        fontSize: '1.2rem',
        maxWidth: '400px',
        opacity: 0.9,
    },

    // RIGHT SIDE - Content/Action
    contentArea: {
        flex: 1, 
        backgroundColor: '#f8fafc', // Light gray background
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
    },
    card: {
        backgroundColor: '#ffffff',
        padding: '60px',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
        textAlign: 'center',
        maxWidth: '450px',
        width: '100%',
    },
    mainTitle: {
        fontSize: '2.2rem',
        color: '#1e3a8a', // Dark blue for contrast
        marginBottom: '10px',
    },
    subText: {
        fontSize: '1rem',
        color: '#64748b',
        marginBottom: '30px',
    },

    // INPUT & BUTTON STYLES
    input: {
        width: '100%',
        padding: '12px',
        margin: '10px 0',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        fontSize: '1rem',
        boxSizing: 'border-box',
        transition: 'border-color 0.3s',
    },
    button: {
        backgroundColor: '#ef4444', // Bold Red
        color: 'white',
        border: 'none',
        padding: '12px 25px',
        borderRadius: '8px',
        fontSize: '1.1rem',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'background-color 0.3s ease',
        width: '100%',
        marginTop: '20px', 
        marginBottom: '20px',
    },
    errorText: {
        color: '#ef4444', 
        fontSize: '0.9rem',
        margin: '10px 0',
    },
    footerText: {
        fontSize: '0.85rem',
        color: '#94a3b8',
    }
};

export default LoginPage;