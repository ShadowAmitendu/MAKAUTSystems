import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TooltipProvider } from '@/components/ui/tooltip'
import {
  applyAccessibilityPrefs,
  getStoredA11yPrefs,
} from '@/lib/accessibility'
import {
  applyThemeAppearance,
  getStoredBackgroundTint,
  getStoredThemeColor,
} from '@/lib/theme-colors'
import './index.css'
import App from './App.tsx'

applyThemeAppearance(getStoredThemeColor(), getStoredBackgroundTint())
applyAccessibilityPrefs(getStoredA11yPrefs())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </StrictMode>,
)
