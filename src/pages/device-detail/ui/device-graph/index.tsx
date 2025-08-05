// pakcage
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Line } from "react-chartjs-2";
import dayjs from "dayjs";
import type { TooltipItem } from "chart.js";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
// slcie
import { S } from './styles';
// layer
import { useGetDeviceGraph } from "@/entity/device/get-device-graph";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function DeviceGraph() {
  const [searchParams, setSearchParams] = useSearchParams();
  const startParam = searchParams.get("startDate");
  const endParam = searchParams.get("endDate");

  const [startDate, setStartDate] = useState(startParam ?? "");
  const [endDate, setEndDate] = useState(endParam ?? "");

  useEffect(() => {
    const params = new URLSearchParams();
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);
    setSearchParams(params);
  }, [startDate, endDate, setSearchParams]);

  const { fetchData } = useGetDeviceGraph({ startDate, endDate });

  const chartData = useMemo(() => {
    if (!fetchData || fetchData.list.length === 0) {
      return { labels: [], datasets: [], meta: { dates: [] } };
    }

    const rawDates = fetchData.list.map((d) => dayjs(d.created_at));
    const formattedFullDates = rawDates.map((d) =>
      d.format("YYYY.MM.DD HH:mm")
    );
    const values = fetchData.list.map((d) => d.data);

    const allLabels = rawDates.map((d) => d.format("YYYY.MM.DD"));

    const startIndex = 0;
    const midIndex = Math.floor(allLabels.length / 2);
    const endIndex = allLabels.length - 1;

    const reducedLabels = allLabels.map((label, index) => {
      if (index === startIndex || index === midIndex || index === endIndex) {
        return label;
      }
      return "";
    });

    return {
      labels: reducedLabels,
      datasets: [
        {
          label: "데이터 수치",
          data: values,
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(75, 192, 192, 0.3)",
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
      meta: {
        dates: formattedFullDates,
      },
    };
  }, [fetchData]);

  return (
    <S.DeviceGraphLayout>
      <div className="_date-wrap">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {fetchData && fetchData.list.length > 0 ? (
        <Line
          style={{ height: "700px" }}
          data={chartData}
          options={{
            responsive: true,
            layout: {
              padding: {
                right: 35,
                top: 35,
              },
            },
            scales: {
              x: {
                ticks: {
                  autoSkip: false,
                  maxTicksLimit: 10,
                  minRotation: 0,
                  maxRotation: 0,
                },
                grid: {
                  drawTicks: false,
                },
              },
              y: {
                ticks: {
                  maxTicksLimit: 10,
                },
                grid: {
                  drawTicks: false,
                },
              },
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  title: (tooltipItems: TooltipItem<"line">[]) => {
                    const index = tooltipItems[0].dataIndex;
                    return `${chartData.meta?.dates?.[index] ?? ""}`;
                  },
                  label: (tooltipItem: TooltipItem<"line">) =>
                    `${tooltipItem.formattedValue}`,
                },
              },
            },
          }}
        />
      ) : (
        <div>데이터가 존재하지 않습니다</div>
      )}
    </S.DeviceGraphLayout>
  );
}

export default DeviceGraph;
