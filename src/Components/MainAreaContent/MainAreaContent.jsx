import React from 'react'
import "./MainAreaContent.css"
import { Routes, Route } from 'react-router-dom'
import Dashboard from '../../Views/DashboardView/DashboardView'
import Users from '../../Views/UsersView/UsersView'
import Offers from '../../Views/OffersView/OffersView'
import Transactions from '../../Views/Transactions/TransactiosView'
import Payouts from '../../Views/PayoutsView/PayoutsView'
import BulkUpload from '../../Views/BulkUpload/BulkUpload'
import Reports from '../../Views/ReportsView/ReportsView'
import Settings from '../../Views/SettingsView/SettingsView'
import Logs from '../../Views/LogsView/LogsView'


const MainAreaContent = () => {



    return (
        <div className="main-area-content">
            <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/Users" element={<Users />} />
                <Route path="/Offers" element={<Offers />} />
                <Route path="/Transactions" element={<Transactions />} />
                <Route path="/Payouts" element={<Payouts />} />
                <Route path="/Bulk-Upload" element={<BulkUpload />} />
                <Route path="/Reports" element={<Reports />} />
                <Route path="/Settings" element={<Settings />} />
                <Route path='/logs' element={<Logs />} />
            </Routes>
        </div>
    )
}

export default MainAreaContent
