import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './Views/DashboardView/DashboardView'
import Users from './Views/UsersView/UsersView'
import Offers from './Views/OffersView/OffersView'
import Transactions from './Views/Transactions/TransactiosView'
import Payouts from './Views/PayoutsView/PayoutsView'
import BulkUpload from './Views/BulkUpload/BulkUpload'
import Reports from './Views/ReportsView/ReportsView'
import Settings from './Views/SettingsView/SettingsView'
import Logs from './Views/LogsView/LogsView'
import DashboardLayout from './Components/DashBoardLayout/DashBoardLayout'


// import Header from './Components/Header/Header'
// import Sidebar from './Components/Sidebar/Sidebar'
// import MainAreaContent from './Components/MainAreaContent/MainAreaContent'

function App() {

  return (
    <BrowserRouter>
      {/* <div className="App">
        <Header />
        <Sidebar />
        <MainAreaContent />
      </div> */}

      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/payouts" element={<Payouts />} />
          <Route path="/bulk-Upload" element={<BulkUpload />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path='/logs' element={<Logs />} />
        </Route>
      </Routes>

    </BrowserRouter>
  )
}

export default App
