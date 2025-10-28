// In UploadPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UploadPage = () => {
  const navigate = useNavigate();
  // State to store the selected file object
  const [selectedFile, setSelectedFile] = useState(null);
  // State for user feedback/status
  const [uploadStatus, setUploadStatus] = useState('');

  // 1. Handles file selection from the input
  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
      setUploadStatus(`File selected: ${event.target.files[0].name}`);
    } else {
      setSelectedFile(null);
      setUploadStatus('');
    }
  };

  // 2. Handles the upload button click
  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus('Please select an audio file first.');
      return;
    }

    setUploadStatus('Uploading file...');

    // --- AWS S3 UPLOAD LOGIC GOES HERE ---
    // In a real application, you would use the AWS SDK or an API Gateway endpoint
    // to upload `selectedFile` to an S3 bucket.
    // Example: await uploadToS3(selectedFile); 
    // This is where you connect to your AWS services!
    
    // --- DUMMY SUCCESS SIMULATION ---
    try {
      // Simulate a successful upload/processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setUploadStatus(`✅ Uploaded "${selectedFile.name}". Generating minutes...`);
      
      // Navigate to the output page after a successful 'upload'
      setTimeout(() => {
        // You would typically pass the job ID or file path as state to the OutputPage
        navigate('/output', { state: { fileName: selectedFile.name } });
      }, 1500); 

    } catch (error) {
      setUploadStatus(`❌ Upload failed: ${error.message}`);
      console.error('Upload Error:', error);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Upload Audio File for Minutes Generation</h1>
      <p style={styles.subtext}>
        Please select an audio file (e.g., MP3, WAV) to begin the transcription and summarization process using AWS Transcribe and Lambda.
      </p>

      <div style={styles.uploadBox}>
        <input
          type="file"
          accept="audio/*" // Restrict to audio file types
          onChange={handleFileChange}
          style={styles.fileInput}
          id="audio-upload"
        />
        <label htmlFor="audio-upload" style={styles.fileLabel}>
            {selectedFile ? `Change File (${selectedFile.name})` : 'Choose Audio File'}
        </label>
        
        {/* Status/Feedback Message */}
        {uploadStatus && (
            <p style={{ ...styles.statusText, color: uploadStatus.includes('failed') || uploadStatus.includes('Please select') ? '#e53e3e' : '#38a169' }}>
                {uploadStatus}
            </p>
        )}
      </div>

      <button
        onClick={handleUpload}
        disabled={!selectedFile || uploadStatus.includes('Uploading') || uploadStatus.includes('Generating')}
        style={styles.button}
      >
        {selectedFile ? 'Upload and Generate Minutes' : 'Select a File to Enable Upload'}
      </button>

      {/* Optional: Placeholder for additional upload constraints */}
      <p style={styles.footer}>Max file size: 100MB | Supported formats: MP3, WAV, FLAC</p>
    </div>
  );
};

// --- STYLES FOR UploadPage ---
const styles = {
    container: {
        maxWidth: '800px',
        margin: '50px auto',
        padding: '30px',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06)',
        backgroundColor: '#ffffff',
        fontFamily: 'Arial, sans-serif',
    },
    header: {
        fontSize: '2rem',
        color: '#1e3a8a',
        marginBottom: '10px',
    },
    subtext: {
        fontSize: '1rem',
        color: '#64748b',
        marginBottom: '30px',
    },
    uploadBox: {
        padding: '40px',
        border: '2px dashed #90cdf4',
        borderRadius: '6px',
        backgroundColor: '#f7fafc',
        marginBottom: '20px',
        textAlign: 'center',
    },
    fileInput: {
        // Hide the default file input
        display: 'none',
    },
    fileLabel: {
        display: 'inline-block',
        padding: '10px 20px',
        backgroundColor: '#4299e1', // Light blue background
        color: 'white',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'background-color 0.2s',
        fontSize: '1rem',
        ':hover': {
            backgroundColor: '#3182ce',
        },
    },
    statusText: {
        marginTop: '15px',
        fontWeight: 'bold',
    },
    button: {
        width: '100%',
        padding: '15px',
        backgroundColor: '#ef4444', // Red action button
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '1.1rem',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'background-color 0.3s ease',
    },
    footer: {
        marginTop: '20px',
        fontSize: '0.85rem',
        color: '#94a3b8',
        textAlign: 'center',
    }
};

export default UploadPage;