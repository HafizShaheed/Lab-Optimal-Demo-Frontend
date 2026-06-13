import React, { useState, useEffect } from "react";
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
import { useSelector } from "react-redux";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function SalesAnalyticsGraph() {
  const [state, setState] = useState({
    month: [],
    order: [],
    customer: [],
  });
  const { monthlySalesAnalytics } = useSelector((state) => state.graphRecord);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: ["Monthly ", "Sales Analytics"],
      },
    },
  };

  const labels = state.month;

  const data = {
    labels,
    datasets: [
      {
        label: "Order",
        data: state.order,
        backgroundColor: "rgb(122, 158, 160)",
      },
      {
        label: "Customer",
        data: state.customer,
        backgroundColor: "rgb(79, 99, 103)",
      },
    ],
  };

  useEffect(() => {
    let label = monthlySalesAnalytics.map((item) => {
      return item?.month?.slice(0, 3);
    });
    let order = monthlySalesAnalytics.map((item) => {
      return item?.OrderMonthlyCount;
    });
    let customer = monthlySalesAnalytics.map((item) => {
      return item?.CustomerMonthlyCount;
    });
    setState({
      month: label,
      order: order,
      customer: customer,
    });
  }, [monthlySalesAnalytics]);

  return <Bar options={options} data={data} title={"Sales Analytics"} />;
}

export default SalesAnalyticsGraph;
