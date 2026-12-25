import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are bundled with the app (no Google Fonts request) and both cover
// every Azerbaijani letter, including ə — the old body font (Outfit) did not.
import '@fontsource/onest/400.css'
import '@fontsource/onest/500.css'
import '@fontsource/onest/600.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import './index.css'
// Visual design layer ("ink and parchment"); styles only — see the header of design.css.
import './design.css'
import './phone.css'
import App from './App.tsx'
import { startAccount, takeSigninFlag } from './account'

// Read the sign-in result off the address before the router sees it.
takeSigninFlag()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Optional accounts: finds out if this copy of the site has the server, then syncs.
void startAccount()
