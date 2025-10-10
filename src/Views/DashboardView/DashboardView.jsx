import React from 'react'
import './DashboardView.css'
import Card from '../../Components/Card/Card'
import PieChart from '../../Components/PieChart/PieChart'
import ScatterPlot from '../../Components/ScatterPlot/ScatterPlot'


const DashboardView = () => {
    return (
        <div className='dashboard-container'>
            <div className='card-container'>

                <Card
                    title="Total users"
                    icon="{<icon />}"
                    totalNumbers="40000"
                    subtitle="more than 50% from last month"
                />

                <Card
                    title="Active users (30d)"
                    icon="{<icon />}"
                    totalNumbers="40000"
                    subtitle="more than 50% from last month"
                />

                <Card
                    title="Total Cashback Colleted"
                    icon="{<icon />}"
                    totalNumbers="40000"
                    subtitle="more than 50% from last month"
                />

                <Card
                    title="Pending Payouts"
                    icon="{<icon />}"
                    totalNumbers="40000"
                    subtitle="more than 50% from last month"
                />

                <Card
                    title="Monthly Payout Liability"
                    icon="{<icon />}"
                    totalNumbers="40000"
                    subtitle="more than 50% from last month"
                />

            </div>

            <div style={{ background: '#fff', borderRadius: '12px', padding: '20px' }} className='graphs'>
                <ScatterPlot />
                <PieChart />
            </div>


        </div>
    )
}

export default DashboardView
