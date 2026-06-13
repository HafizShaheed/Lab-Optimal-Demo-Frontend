import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import NullGraph from '../../assets/images/nullGraph.png';

function Circlgraph({ ratioGraph }) {

    const [graphVal, setGraphVal] = useState(false);
    const chartRef = useRef(null);
    console.log('ratioGraph', ratioGraph, graphVal)

    useEffect(() => {
        if (graphVal) {
            const ctx = chartRef.current.getContext('2d');

            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    // red, yellow, green
                    labels: ['#ff0000', '#feb117', '#008000'],
                    datasets: [{
                        label: 'Dataset 1',
                        data: graphVal,
                        backgroundColor: [
                            '#ff0000',
                            '#feb117',
                            '#008000'
                        ],
                        borderColor: 'transparent', // Set border color to transparent
                        borderWidth: 0 // Remove border
                    }]
                },
                options: {
                    plugins: {
                        legend: {
                            display: false // Hide legend
                        }
                    }
                }
            });
        }
    }, [graphVal]);

    useEffect(() => {
        const { abnormalPercentage = 0, atRiskPercentage = 0, desirablePercentage = 0 } = ratioGraph;
        if (!abnormalPercentage && !atRiskPercentage && !desirablePercentage) {
            setGraphVal(false);
            return;
        }
        setGraphVal([abnormalPercentage, atRiskPercentage, desirablePercentage]);
    }, [ratioGraph]);

    return (
        <div className="chart-wrap">
            {graphVal
                ?
                <canvas ref={chartRef} style={{ border: 'none' }}></canvas>
                :
                <img src={NullGraph} className='img-fluid' alt="DummyCanvas" />
            }
        </div>
    );
}

export default Circlgraph;
