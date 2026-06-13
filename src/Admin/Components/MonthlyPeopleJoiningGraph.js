import React, { useEffect, useState } from "react";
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

function MonthlyPeopleJoiningGraph() {
  const [state, setState] = useState({
    source: [],
    customerCount: [],
    practitionerCount: [],
  });
  const { monthlyPeopleJoining } = useSelector((state) => state.graphRecord);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: ["Monthly ", "People Joining From"],
      },
    },
  };

  const labels = state.source;

  const data = {
    labels,
    datasets: [
      {
        label: "Customer",
        data: state.customerCount,
        backgroundColor: "rgb(122, 158, 160)",
      },
      {
        label: "Practitioner",
        data: state.practitionerCount,
        backgroundColor: "rgb(79, 99, 103)",
      },
    ],
  };

  useEffect(() => {
    let customer = monthlyPeopleJoining.map((item) => {
      return item?.customerCount;
    });
    let practitioner = monthlyPeopleJoining.map((item) => {
      return item?.practitionerCount;
    });
    let src = monthlyPeopleJoining.map((item) => {
      return item.source;

      //   switch (item.source) {
      //     case "Friend or family member":
      //       return "FNF";
      //     case "Instagram":
      //       return "Inst";
      //     case "Facebook":
      //       return "FB";
      //     case "Tik Tok":
      //       return "TikTok";
      //     case "Online advertisement":
      //       return "Ad";
      //     case "Google search":
      //       return "Google";
      //     case "News article":
      //       return "News";
      //     case "Influencer/Ambassador":
      //       return "Influencer";
      //     default:
      //       return item.source; // If the source is not matched, return the original source
      //   }
    });

    setState({
      source: src,
      customerCount: customer,
      practitionerCount: practitioner,
    });
  }, [monthlyPeopleJoining]);

  return <Bar options={options} data={data} title={"People Joining From"} />;
}

export default MonthlyPeopleJoiningGraph;
