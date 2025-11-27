"use client";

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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  data: { code: string; description: string; count: number }[];
}

export default function PaymentStatusBarChart({ data }: Props) {
  const chartData = {
    labels: data.map((d) => d.description),
    datasets: [
      {
        label: "결제 상태별 개수",
        data: data.map((d) => d.count),
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)", // PENDING
          "rgba(75, 192, 192, 0.6)", // SUCCESS
          "rgba(255, 99, 132, 0.6)", // FAILED
          "rgba(255, 159, 64, 0.6)", // CANCELLED
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    devicePixelRatio: 2,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "최근 30일 결제 상태 통계" },
    },
  };

  return <Bar data={chartData} options={options} />;
}
