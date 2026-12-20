import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'

import PantryPage from './pages/PantryPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <PantryPage />
  </StrictMode>,
)
