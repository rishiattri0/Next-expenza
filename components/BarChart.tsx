"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useTheme } from "@/contexts/ThemeContext";
import { useState, useEffect } from "react";
import { formatINR, formatINRShort } from "@/lib/currency";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Record {
  date: string;
  amount: number;
  category: string;
}

const BarChart = ({ records }: { records: Record[] }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [windowWidth, setWindowWidth] = useState(1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 640;

  const aggregateByDate = (records: Record[]) => {
    const dateMap = new Map<
      string,
      { total: number; categories: string[]; originalDate: string }
    >();

    records.forEach((record) => {
      const dateObj = new Date(record.date);
      const year = dateObj.getUTCFullYear();
      const month = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
      const day = String(dateObj.getUTCDate()).padStart(2, "0");
      const dateKey = `${year}-${month}-${day}`;
      const existing = dateMap.get(dateKey);

      if (existing) {
        existing.total += record.amount;
        if (!existing.categories.includes(record.category)) {
          existing.categories.push(record.category);
        }
      } else {
        dateMap.set(dateKey, {
          total: record.amount,
          categories: [record.category],
          originalDate: record.date,
        });
      }
    });

    return Array.from(dateMap.entries())
      .map(([date, data]) => ({
        date,
        amount: data.total,
        categories: data.categories,
        originalDate: data.originalDate,
      }))
      .sort(
        (a, b) =>
          new Date(a.originalDate).getTime() -
          new Date(b.originalDate).getTime()
      );
  };

  const aggregatedData = aggregateByDate(records);

  /** Blue-dominant palette; hot reds only for genuinely large days. */
  const getAmountColor = (amount: number) => {
    if (amount > 200)
      return {
        bg: isDark ? "rgba(248, 113, 113, 0.85)" : "rgba(239, 68, 68, 0.8)",
        border: isDark ? "rgba(252, 165, 165, 0.9)" : "rgba(185, 28, 28, 1)",
      };
    if (amount > 100)
      return {
        bg: isDark ? "rgba(96, 165, 250, 0.9)" : "rgba(59, 130, 246, 0.85)",
        border: isDark ? "rgba(191, 219, 254, 0.9)" : "rgba(29, 78, 216, 1)",
      };
    if (amount > 50)
      return {
        bg: isDark ? "rgba(56, 189, 248, 0.8)" : "rgba(14, 165, 233, 0.8)",
        border: isDark ? "rgba(186, 230, 253, 0.9)" : "rgba(3, 105, 161, 1)",
      };
    return {
      bg: isDark ? "rgba(30, 64, 175, 0.85)" : "rgba(37, 99, 235, 0.55)",
      border: isDark ? "rgba(96, 165, 250, 0.7)" : "rgba(29, 78, 216, 0.9)",
    };
  };

  const data = {
    labels: aggregatedData.map((item) => {
      const [, month, day] = item.date.split("-");
      return `${month}/${day}`;
    }),
    datasets: [
      {
        data: aggregatedData.map((item) => item.amount),
        backgroundColor: aggregatedData.map(
          (item) => getAmountColor(item.amount).bg
        ),
        borderColor: aggregatedData.map(
          (item) => getAmountColor(item.amount).border
        ),
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
        maxBarThickness: 46,
      },
    ],
  };

  const axisColor = isDark ? "#93a3c0" : "#55637d";
  const gridColor = isDark ? "rgba(96,165,250,0.12)" : "rgba(37,99,235,0.1)";

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: false },
      tooltip: {
        backgroundColor: isDark
          ? "rgba(7, 13, 26, 0.96)"
          : "rgba(255, 255, 255, 0.98)",
        titleColor: isDark ? "#f2f6ff" : "#0a1424",
        bodyColor: isDark ? "#c7d4ec" : "#334155",
        borderColor: isDark
          ? "rgba(96, 165, 250, 0.35)"
          : "rgba(37, 99, 235, 0.25)",
        borderWidth: 1,
        cornerRadius: 10,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function (context: { dataIndex: number }) {
            const item = aggregatedData[context.dataIndex];
            const categoriesText =
              item.categories.length > 1
                ? `Categories: ${item.categories.join(", ")}`
                : `Category: ${item.categories[0]}`;
            return [`Total: ${formatINR(item.amount)}`, categoriesText];
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Date",
          font: { size: isMobile ? 11 : 12, weight: "bold" as const },
          color: axisColor,
        },
        ticks: {
          font: { size: isMobile ? 10 : 11 },
          color: axisColor,
          maxRotation: isMobile ? 45 : 0,
          minRotation: isMobile ? 45 : 0,
        },
        grid: { display: false },
        border: { color: gridColor },
      },
      y: {
        title: {
          display: true,
          text: "Amount (₹)",
          font: { size: isMobile ? 11 : 12, weight: "bold" as const },
          color: axisColor,
        },
        ticks: {
          font: { size: isMobile ? 10 : 11 },
          color: axisColor,
          callback: (value: string | number) => formatINRShort(Number(value)),
        },
        grid: { color: gridColor },
        border: { display: false },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="relative h-64 w-full sm:h-72 md:h-80">
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
