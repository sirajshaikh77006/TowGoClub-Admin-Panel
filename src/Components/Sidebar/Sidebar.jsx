import React from 'react'
import './Sidebar.css'
import { SidebarData } from '../../Data/SidebarData'

const Sidebar = () => {
    return (
        <div className='sidebar'>

            {/* Logo */}

            <div className='logo'>
                <img src='/' />
                <span className='logoText'>
                    TowGoClub Admin
                </span>
            </div>

            <ul className='sidebarList' >
                {SidebarData.map((item, index) => {
                    return (
                        <li key={index} className='row' id={window.location.pathname === item.link ? "active" : ""} onClick={() => { window.location.pathname = item.link }}>
                            <div className='icon'>{item.icon}</div>
                            <div className='title'>{item.title}</div>
                        </li>
                    )
                })}
            </ul>
        </div >
    )
}

export default Sidebar
