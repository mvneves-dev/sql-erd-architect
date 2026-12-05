import React from 'react';import{createRoot}from'react-dom/client';import App from './telas/App';import './style.css';
console.info('%cSQL ERD Architect • Marcus V. Neves | NVX — github.com/mvneves-dev','color:#d6b56d;background:#11161e;padding:6px 10px;border:1px solid #3d3523;border-radius:4px;font:12px monospace');
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
