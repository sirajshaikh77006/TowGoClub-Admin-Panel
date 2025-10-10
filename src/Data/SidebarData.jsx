import React from 'react'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import InsertChartOutlinedOutlinedIcon from '@mui/icons-material/InsertChartOutlinedOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';


export const SidebarData = [
    {
        title: "Dashboard",
        icon: <DashboardOutlinedIcon />,
        link: "/dashboard"
    },

    {
        title: "Users",
        icon: <PeopleAltOutlinedIcon />,
        link: "/users"
    },

    {
        title: "Offers",
        icon: <LocalOfferOutlinedIcon />,
        link: "/offers"
    },

    {
        title: "Transactions",
        icon: <AccountBalanceWalletOutlinedIcon />,
        link: "/transactions"
    },

    {
        title: "Payouts",
        icon: <PaymentsOutlinedIcon />,
        link: "/payouts"
    },

    {
        title: "Bulk Upload",
        icon: <FileUploadOutlinedIcon />,
        link: "/bulk-upload"
    },

    {
        title: "Reports",
        icon: <InsertChartOutlinedOutlinedIcon />,
        link: "/reports"
    },
    {
        title: "Settings",
        icon: <SettingsOutlinedIcon />,
        link: "/settings"
    },
    {
        title: "Logs",
        icon: <DescriptionOutlinedIcon />,
        link: "/logs"
    },
]



