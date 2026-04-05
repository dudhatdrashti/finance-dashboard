import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function Charts({ data }) {

  // ✅ EMPTY CHECK
  if (!data || data.length === 0) {
    return (
      <div className="grid md:grid-cols-2 gap-5 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm text-center text-gray-500">
          No chart data
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm text-center text-gray-500">
          No chart data
        </div>
      </div>
    );
  }

  const lineData = {
    labels: data.map(d => d.date),
    datasets: [
      {
        label: "Balance",
        data: data.map(d => d.amount),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        fill: true,
      },
    ],
  };

  const categoryData = {};
  data.forEach(d => {
    categoryData[d.category] =
      (categoryData[d.category] || 0) + d.amount;
  });

  const pieData = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData),
        backgroundColor: ["#60a5fa", "#fbbf24", "#34d399"],
      },
    ],
  };

  return (
    <div className="grid md:grid-cols-2 gap-5 mb-6">

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <h2 className="text-sm font-semibold mb-3">Balance Trend</h2>
        <Line data={lineData} />
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <h2 className="text-sm font-semibold mb-3">Spending Breakdown</h2>
        <Pie data={pieData} />
      </div>

    </div>
  );
}