"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  data: { type: string; description: string; count: number }[];
}

export default function PayTypeDoughnutChart({ data }: Props) {
  const chartData = {
    labels: data.map((d) => d.description),
    datasets: [
      {
        label: "결제유형 비율",
        data: data.map((d) => d.count),
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 159, 64, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <Doughnut
      data={chartData}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        devicePixelRatio: 2,
      }}
    />
  );
}
