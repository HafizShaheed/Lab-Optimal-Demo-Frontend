import React from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

import { faker } from "@faker-js/faker";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);


function Graph({title}) {

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "top",
            },
            title: {
                display: true,
                text: ["Monthly ",title],
            },
        },
    };
    
    const labels = ["January", "February", "March", "April", "May", "June", "July"];
    
    const data = {
        labels,
        datasets: [
            {
                label: "Order",
                data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
                backgroundColor: "rgb(122, 158, 160)",
            },
            {
                label: "Customer",
                data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
                backgroundColor: "rgb(79, 99, 103)",
            },
        ],
    };
    

    return <Bar options={options} data={data} title={title}/>;
}

export default Graph;