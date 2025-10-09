import React from 'react'
import './Header.css'
import { IoMdNotificationsOutline } from "react-icons/io";
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange } from '@mui/material/colors';


const Header = () => {
    return (
        <div className="header">
            <div  >
                <input type="text" placeholder="Search users, transactions..." className="headerSearch" />
            </div>
            <div className='flex items-center gap-4'>
                <img src="https://via.placeholder.com/40" alt="Profile" className="headerImg" />
                <IoMdNotificationsOutline className='w-5 h-5' />

                <Avatar sx={{ bgcolor: deepOrange[300] }}>AD</Avatar>
                <span className='text-'>Admin</span>


            </div>
        </div>
    )
}

export default Header
