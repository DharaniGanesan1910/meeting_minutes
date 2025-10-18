import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OutputPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const text = location.state?.text || 'No text provided';

  const summary = text.substring(0, 200) + (text.length > 200 ? '...' : '');

  return (
    <div className="container">
      <h1>Meeting Summary</h1>
      <div className="summary-box">{summary}</div>
      <button onClick={() => navigate('/upload')}>Back</button>
    </div>
  );
}

export default OutputPage;
