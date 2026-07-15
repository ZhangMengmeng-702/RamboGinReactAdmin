import React from 'react'
import ReactDOM from 'react-dom/client'
import { MainLayout } from './layouts'
import DashboardPage from './pages/dashboard'
import { applyTheme } from './theme'
import './theme/base.css'

// 应用默认主题
applyTheme('cyber-purple')

const App: React.FC = () => (
  <MainLayout>
    <DashboardPage />
  </MainLayout>
)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)