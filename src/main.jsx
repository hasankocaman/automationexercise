import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import './dark-overrides.css'
import './focus-mode.css'
import { LanguageProvider } from './context/LanguageContext'
import { ZoomProvider } from './context/ZoomContext'
import { AuthProvider } from './context/AuthContext'
import { EN_PREFIX, localeFromPathname } from './utils/seo'
import { initAnalytics } from './utils/analytics'

function migrateLegacyHashRoute() {
    const hashPath = window.location.hash
    if (!hashPath.startsWith('#/')) return

    const cleanPath = hashPath.slice(1)
    window.history.replaceState(null, '', cleanPath)
}

migrateLegacyHashRoute()

// Ölçüm kancası — `VITE_PLAUSIBLE_DOMAIN` tanımlı değilse hiçbir şey yapmaz,
// yani varsayılan durumda hiçbir dış istek gitmez.
initAnalytics()

// DİL-AYRIK URL (Documents/seo-phase-2-plan.md §2.1): URL `/en` ile başlıyorsa
// router'ı o basename ile kur. Böylece App.jsx'teki 43 route İKİLENMEZ ve tüm
// <Link to="/docker"> kullanımları otomatik olarak /en/docker olur — EN gezinti
// EN'de kalır. URL dil için tek otoritedir (§2.2).
const routerLocale = localeFromPathname(window.location.pathname)
const routerBasename = routerLocale === 'en' ? EN_PREFIX : '/'

// Sahte API (MSW) burada BAŞLATILMAZ: eskiden render'dan önce, her sayfada
// başlatılıyordu ve sayfa açılışını servis çalışanının kaydına bağlıyordu.
// Artık yalnızca onu kullanan bileşenler ilk ihtiyaçta başlatır
// (src/mocks/startMockWorker.js).
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter basename={routerBasename}>
            <ZoomProvider>
                <LanguageProvider initialLanguage={routerLocale}>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </LanguageProvider>
            </ZoomProvider>
        </BrowserRouter>
    </StrictMode>,
)
