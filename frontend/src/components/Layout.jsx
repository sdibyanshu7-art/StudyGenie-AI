import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import TopNav from './TopNav.jsx'

export default function Layout() {
  return (
    <div className="app-shell min-h-screen text-slate-100">
      <Sidebar />
      <main className="main-panel min-h-screen bg-slate-950/80 backdrop-blur-xl p-6 lg:pl-72">
        <TopNav />
        <div className="content-area mt-6 space-y-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
