import React from 'react'
import './Sidebar.css'
import { SidebarData } from '../../Data/SidebarData'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {

    const location = useLocation();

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
                    const isActive = location.pathname === item.link
                    return (
                        // <li key={index} className={`row ${isActive ? 'active' : ''}`} /*</ul>onClick={() => { <Link to={item.link} /> }}>
                        //     // <div className='icon'>{item.icon}</div>
                        //     // <div className='title'>{item.title}</div> */}
                        // </li>

                        <li key={index} className={`row ${isActive ? 'active-one' : ''}`}>
                            <div className='icon'>{item.icon}</div>
                            <Link to={item.link} className='link'>
                                {/* ✅ Proper navigation */}
                                <div className='title'>{item.title}</div>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </div >
    )
}

export default Sidebar
