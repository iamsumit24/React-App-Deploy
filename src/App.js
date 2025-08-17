import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* Title */}
        <h1>Sumit Tiwari</h1>
        <p>Trained DevOps Engineer | AWS | Docker | Kubernetes | Jenkins</p>

        {/* Links Section */}
        <div className="links">
          <a 
            href="https://github.com/iamsumit24" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="github"
          >
            GitHub
          </a>

          <a 
            href="https://www.linkedin.com/in/sumittiwaridevops/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="linkedin"
          >
            LinkedIn
          </a>

          <a 
            href="https://portfolio-sumit24.netlify.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="portfolio"
          >
            Portfolio
          </a>
        </div>
      </header>
    </div>
  );
}

export default App;

