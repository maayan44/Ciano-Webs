import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'

console.log(
  '%c ciano.webs %c Built with React + Vite. Like what you see? https://wa.me/972509127255',
  'background:#4053FF;color:#F4F4F2;font:700 13px monospace;padding:4px 8px;border-radius:4px',
  'color:#999;font:12px monospace',
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
