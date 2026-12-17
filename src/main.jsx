import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.jsx'
import './shared/styles/base.css'
import './shared/styles/effects.css'
import './features/events/events.css'
import './features/team/team.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
