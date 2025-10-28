// In OutputPage.js
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// --- CONFIGURATION: REPLACE THIS WITH YOUR ACTUAL API ENDPOINT ---
const API_ENDPOINT = 'https://87xs8p1lq8.execute-api.us-east-1.amazonaws.com/prod';
// -----------------------------------------------------------------

function OutputPage() {
    const location = useLocation();
    // Assuming the UploadPage passed a unique ID or the file name as the Job ID
    const jobId = location.state?.fileName || 'Unknown_Job_ID'; 

    const [summaryData, setSummaryData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Function to fetch the minutes from the backend
    const fetchMinutes = async () => {
        setIsLoading(true);
        setError(null);
        
        try {
            const response = await fetch(API_ENDPOINT, {
                method: 'POST', // Or 'GET', depending on your API design
                headers: {
                    'Content-Type': 'application/json',
                    // Add Authorization header if using Cognito/Auth:
                    // 'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
                },
                // Send the Job ID to your backend to look up the results
                body: JSON.stringify({ jobId: jobId }), 
            });

            if (!response.ok) {
                // Handle API error responses (e.g., 404, 500)
                throw new Error(`Server responded with status: ${response.status}`);
            }

            const data = await response.json();

            // Check if processing is still in progress (essential for asynchronous jobs)
            if (data.status === 'PROCESSING') {
                // If not ready, update status and try again later
                setSummaryData({ status: data.status, message: 'Processing is still underway...' });
                setTimeout(fetchMinutes, 5000); // Poll again in 5 seconds
                return;
            }

            if (data.status === 'COMPLETED' && data.summary && data.transcription) {
                // --- SUCCESS: Set the actual data from the backend ---
                setSummaryData(data);
                setIsLoading(false);
            } else {
                // Handle cases where status is COMPLETED but data is missing or bad
                throw new Error('Processing completed, but output data is incomplete.');
            }

        } catch (err) {
            console.error('API Fetch Error:', err);
            setError(`Could not retrieve minutes. ${err.message}.`);
            setIsLoading(false);
        }
    };

    // 3. Start fetching when the component mounts
    useEffect(() => {
        fetchMinutes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jobId]); // Dependency array ensures it runs when the page loads for a new job

    // --- Conditional Rendering ---
    
    // 4. Loading/Processing State
    if (isLoading || (summaryData && summaryData.status === 'PROCESSING')) {
        return (
            <div style={styles.container}>
                <h1 style={styles.header}>Processing Minutes...</h1>
                <p style={styles.statusText}>Analyzing **{jobId}** with AWS Transcribe and AI summarization.</p>
                <div style={styles.loader}></div>
                <p style={styles.statusText}>
                    {summaryData?.message || 'Connecting to AWS services...'}
                </p>
            </div>
        );
    }

    // 5. Error State
    if (error) {
        return (
            <div style={styles.container}>
                <h1 style={styles.header}>Processing Error ❌</h1>
                <p style={{ ...styles.statusText, color: '#e53e3e' }}>{error}</p>
            </div>
        );
    }
    
    // 6. Successful Display (Uses the fetched data)
    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Meeting Minutes Generated</h1>
            <p style={styles.subHeader}>
                **File:** {summaryData.fileName || jobId} | **Date:** {new Date(summaryData.date || Date.now()).toLocaleDateString()}
            </p>

            {/* Summary Section */}
            <div style={styles.outputSection}>
                <h2 style={styles.sectionTitle}>Summary & Action Items</h2>
                {/* Display the actual fetched summary */}
                <pre style={styles.summaryPre}>{summaryData.summary}</pre>
            </div>

            {/* Full Transcription Section */}
            <div style={styles.outputSection}>
                <h2 style={styles.sectionTitle}>Full Transcription</h2>
                {/* Display the actual fetched transcription */}
                <p style={styles.transcriptionText}>{summaryData.transcription}</p>
            </div>

            <button onClick={() => window.print()} style={styles.printButton}>
                Print/Export Minutes
            </button>
        </div>
    );
}

// --- STYLES (Identical to previous answer for visual consistency) ---

const styles = {
    container: {
        maxWidth: '900px',
        margin: '50px auto',
        padding: '30px',
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        fontFamily: 'Arial, sans-serif',
    },
    header: {
        fontSize: '2.5rem',
        color: '#1e3a8a', 
        marginBottom: '5px',
    },
    subHeader: {
        fontSize: '1rem',
        color: '#64748b',
        marginBottom: '30px',
        paddingBottom: '15px',
        borderBottom: '1px solid #f1f5f9',
    },
    outputSection: {
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#f8fafc', 
        borderRadius: '6px',
    },
    sectionTitle: {
        fontSize: '1.5rem',
        color: '#3b82f6', 
        borderBottom: '2px solid #3b82f6',
        paddingBottom: '5px',
        marginBottom: '15px',
    },
    summaryPre: {
        whiteSpace: 'pre-wrap',
        fontFamily: 'inherit',
        fontSize: '1.1rem',
        lineHeight: '1.8',
        color: '#1e3a8a',
        fontWeight: '500', 
    },
    transcriptionText: {
        fontSize: '0.95rem',
        lineHeight: '1.6',
        color: '#475569',
        borderLeft: '3px solid #cbd5e1',
        paddingLeft: '15px',
    },
    printButton: {
        display: 'block',
        width: 'auto',
        margin: '30px auto 10px auto',
        padding: '12px 30px',
        backgroundColor: '#ef4444', 
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '1.1rem',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'background-color 0.3s ease',
    },
    statusText: {
        textAlign: 'center',
        color: '#475569',
        fontSize: '1.1rem',
    },
    loader: {
        margin: '20px auto',
        border: '5px solid #f3f3f3',
        borderTop: '5px solid #3b82f6',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        animation: 'spin 1s linear infinite',
    }
};

export default OutputPage;