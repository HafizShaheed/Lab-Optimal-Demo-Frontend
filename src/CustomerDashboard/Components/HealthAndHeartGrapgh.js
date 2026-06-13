import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Chart from 'chart.js/auto';
import NullGraph from '../../assets/images/nullGraph.png';

function HealthAndHeartGrapgh({ data }) {
    console.log('data', data);
    const { currentUser } = useSelector(store => store.currentUser);
    let { gender, dob } = currentUser;
    const calculateAge = (dobString) => {
        const dob = new Date(dobString);
        const now = new Date();
        let age = now.getFullYear() - dob.getFullYear();
        if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) {
            age--;
        }
        return age;
    };

    const [graphVal, setGraphVal] = useState(false);
    const chartRef = useRef(null);

    useEffect(() => {
        if (data) {
            if (!data?.scoresDistribution['0-35'] && !data?.scoresDistribution['36-70'] && !data?.scoresDistribution['71-100']) {
                setGraphVal(false);
                return;
            }
            setGraphVal(data?.scoresDistribution);
        }
    }, [data]);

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
                        data: [graphVal['0-35'], graphVal['36-70'], graphVal['71-100']],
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

    return (
        <div className="vital-stats-outer vital-stats-outer-heartscore">
            <div className="vital-stats-inner">
                <h4 className="vital-stat-head">Statistics</h4>
                <div className="vital-stat-detail">
                    <span>Statistics: {gender}, {calculateAge(dob)} years of ages</span>
                </div>
            </div>
            <div className="healthscore-container">
                <div className="outer-three-cond outer-three-cond-healthscore">
                    <div className="inner-three-cond inner-three-cond-healthscore">
                        <span>0-35</span>
                        <div className="cond-circle-outer cond-circle-outer-healthscore">
                            {" "}
                            <div className="inner-cond-circle red-circle-recommend"></div>
                            <span className="percent-health-score">{`${graphVal['0-35'] || '0'}%`}</span>
                        </div>
                    </div>
                    <div className="inner-three-cond inner-three-cond-healthscore">
                        <span>36-70</span>
                        <div className="cond-circle-oute cond-circle-outer-healthscore">
                            {" "}
                            <div className="inner-cond-circle orange-circle-recommend"></div>
                            <span className="percent-health-score">{`${graphVal['36-70'] || '0'}%`}</span>
                        </div>
                    </div>
                    <div className="inner-three-cond inner-three-cond-healthscore">
                        <span>71-100</span>
                        <div className="cond-circle-outer cond-circle-outer-healthscore">
                            {" "}
                            <div className="inner-cond-circle green-circle-recommend"></div>
                            <span className="percent-health-score">{`${graphVal['71-100'] || '0'}%`}</span>
                        </div>
                    </div>
                </div>
                <div className="circle-container">
                    {graphVal
                        ?
                        <canvas ref={chartRef} style={{ border: 'none', width: '100%' }}></canvas>
                        :
                        <img src={NullGraph} className='img-fluid' />
                    }
                </div>
            </div>
        </div>
    );
};

export default HealthAndHeartGrapgh;
