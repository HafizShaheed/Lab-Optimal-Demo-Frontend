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

function MonthlyProductsGraph() {
  const [state, setState] = useState({
    month: [],
    buildProduct: [],
    mainProduct: [],
  });
  const { monthlyProducts } = useSelector((state) => state.graphRecord);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: ["Monthly ", "Products"],
      },
    },
  };

  const labels = state.month;

  const data = {
    labels,
    datasets: [
      {
        label: "Build Product",
        data: state.buildProduct,
        backgroundColor: "rgb(122, 158, 160)",
      },
      {
        label: "Main Product",
        data: state.mainProduct,
        backgroundColor: "rgb(79, 99, 103)",
      },
    ],
  };

  useEffect(() => {
    let label = monthlyProducts.map((item) => {
      return item?.month?.slice(0, 3);
    });
    let build = monthlyProducts.map((item) => {
      return item?.BuildProductMonthlyCount;
    });
    let main = monthlyProducts.map((item) => {
      return item?.MainProductMonthlyCount;
    });

    setState({
      month: label,
      buildProduct: build,
      mainProduct: main,
    });
  }, [monthlyProducts]);

  return <Bar options={options} data={data} title={"Products"} />;
}

export default MonthlyProductsGraph;
