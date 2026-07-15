import React from 'react'
import ReactDOM from 'react-dom/client'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import './styles/theme.css'

// 暂时直接渲染仪表盘页面，后续接入路由
const App: React.FC = () => {
  return (
    <Layout>
      <Dashboard />
    </Layout>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)