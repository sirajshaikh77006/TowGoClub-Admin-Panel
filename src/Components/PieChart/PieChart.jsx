// import React from 'react'
// import './PieChart.css'
// import { ResponsivePie } from '@nivo/pie'


// const PieChart = ({ data }) => {
//     return (
//         <div style={{ height: 400, width: '100%' }}>
//             <ResponsivePie /* or Pie for fixed dimensions */
//                 data={data}
//                 margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
//                 innerRadius={0.5}
//                 padAngle={0.6}
//                 cornerRadius={2}
//                 activeOuterRadiusOffset={8}
//                 arcLinkLabelsSkipAngle={10}
//                 arcLinkLabelsTextColor="#333333"
//                 arcLinkLabelsThickness={2}
//                 arcLinkLabelsColor={{ from: 'color' }}
//                 arcLabelsSkipAngle={10}
//                 arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
//                 legends={[
//                     {
//                         anchor: 'bottom',
//                         direction: 'row',
//                         translateY: 56,
//                         itemWidth: 100,
//                         itemHeight: 18,
//                         symbolShape: 'circle'
//                     }
//                 ]}
//             />
//         </div>
//     )
// }

// export default PieChart
import React from 'react';
import { ResponsivePie } from '@nivo/pie';
// import { pieChartData } from '../../Data/PieChartData'

const PieChart = () => {
    const sampleData = [
        { id: "Users", label: "Users", value: 450 },
        { id: "Transactions", label: "Transactions", value: 320 },
        { id: "Payouts", label: "Payouts", value: 150 },
        { id: "Offers", label: "Offers", value: 210 },
    ];

    return (
        <div style={{ height: '400px', width: '40%' }}>
            <ResponsivePie
                data={sampleData}
                margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                innerRadius={0.5}
                padAngle={0.6}
                cornerRadius={3}
                activeOuterRadiusOffset={8}
                borderWidth={1}
                borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
                arcLinkLabelsSkipAngle={10}
                arcLinkLabelsTextColor="#333333"
                arcLinkLabelsThickness={2}
                arcLinkLabelsColor={{ from: 'color' }}
                arcLabelsSkipAngle={10}
                arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
                legends={[
                    {
                        anchor: 'bottom',
                        direction: 'row',
                        translateY: 56,
                        itemWidth: 100,
                        itemHeight: 18,
                        symbolShape: 'circle',
                    },
                ]}
            />
        </div>
    );
};

export default PieChart;
