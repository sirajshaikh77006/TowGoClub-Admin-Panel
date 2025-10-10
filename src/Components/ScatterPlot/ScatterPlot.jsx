import React from 'react';
import { ResponsiveScatterPlot } from '@nivo/scatterplot';

const ScatterPlot = () => {
    const data = [
        {
            id: 'Group A',
            data: [
                { x: 10, y: 20 },
                { x: 20, y: 35 },
                { x: 30, y: 45 },
                { x: 40, y: 60 },
            ],
        },
        {
            id: 'Group B',
            data: [
                { x: 10, y: 15 },
                { x: 20, y: 25 },
                { x: 30, y: 30 },
                { x: 40, y: 55 },
            ],
        },
    ];

    return (
        <div style={{ height: 400, width: "60%" }}>
            <ResponsiveScatterPlot
                data={data}
                margin={{ top: 70, right: 80, bottom: 80, left: 80 }}
                xScale={{ type: 'linear', min: 0, max: 'auto' }}
                yScale={{ type: 'linear', min: 0, max: 'auto' }}
                blendMode="multiply"
                axisBottom={{
                    orient: 'bottom',
                    legend: 'X Axis',
                    legendPosition: 'middle',
                    legendOffset: 46,
                }}
                axisLeft={{
                    orient: 'left',
                    legend: 'Y Axis',
                    legendPosition: 'middle',
                    legendOffset: -60,
                }}
                colors={{ scheme: 'category10' }}
            />
        </div>
    );
};

export default ScatterPlot;
