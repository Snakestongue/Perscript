import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RoutesPage from './RoutesPage.jsx'
import './index.css'
import { startJavaEngine } from './lang/javaProvider.js'
import { ClerkProvider } from '@clerk/react'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
      signInForceRedirectUrl="http://localhost:5173/Perscript/"
      signUpForceRedirectUrl="http://localhost:5173/Perscript/"
      afterSignOutUrl="http://localhost:5173/Perscript/"//"https://snakestongue.github.io/Perscript/"
    >
      <RoutesPage />
    </ClerkProvider>
  </StrictMode>
)

const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 500))
const boot = () => idle(() => startJavaEngine())

if (document.readyState === 'complete') boot()
else window.addEventListener('load', boot, { once: true })