import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Basic Error Reporting
window.onerror = function (message, source, lineno, colno, error) {
    const div = document.createElement('div');
    div.style.color = 'red';
    div.style.padding = '20px';
    div.style.fontWeight = 'bold';
    div.innerHTML = `<h1>Error Encountered</h1><pre>${message}\n${source}:${lineno}:${colno}</pre>`;
    document.body.appendChild(div);
};

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
