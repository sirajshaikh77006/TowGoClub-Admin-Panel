import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import Sidebar from '../Sidebar/Sidebar'
import './DashBoardLayout.css'

const DashBoardLayout = () => {
    return (
        <div>
            <Header className="header-content" />
            <Sidebar className="sidebar-content" />
            <div className="main-area-content">
                <Outlet />
            </div>
        </div>
    )
}

export default DashBoardLayout
