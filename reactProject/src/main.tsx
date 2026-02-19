import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { RecipeProvider } from './providers/imageProvider/index.tsx';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <RecipeProvider>
    <App />
    </RecipeProvider>
    </BrowserRouter>
  </StrictMode>,
)
