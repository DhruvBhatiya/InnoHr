"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import AttendanceBySite from "../../components/chart/AttendanceBySite";

type RecordType = {
  site_name: string;
  date: string;
  total_hours: number;
};

export default function DashboardPage() {
  const [data, setData] = useState<RecordType[]>([]);

  const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImZiNjNhYWIxLTM3ZWItNDdhOC1hNTVhLTU0MDNkMGI4NjM1OSIsIm1vYmlsZV9udW1iZXIiOiI4MDAwMTMyODI3IiwiY291bnRyeV9jb2RlIjoiKzkxIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc2MzMzOTU3LCJleHAiOjE3NzY5Mzg3NTd9.UrhtHq3zsQu6eFSyUsMNfLQTNkiyV_EKEJHsDwNFpB0";
  const BASE_URL = "http://80.225.250.188:3000";

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // const res = await fetch(`${BASE_URL}/attendance/filter`, {
      //   headers: {
      //     Authorization: `Bearer ${AUTH_TOKEN}`,
      //   },
      // });

      const today = new Date();
const last7Days = new Date();
last7Days.setDate(today.getDate() - 7);

const formatDate = (d: Date) => d.toISOString().split("T")[0];

const startDate = formatDate(last7Days);
const endDate = formatDate(today);

const url = `${BASE_URL}/attendance/filter?startDate=${startDate}&endDate=${endDate}`;

const res = await fetch(url, {
  headers: {
    Authorization: `Bearer ${AUTH_TOKEN}`,
  },
  cache: "no-store",
});

      const result = await res.json();
      setData(result.data?.records || []);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= CALCULATIONS ================= */

  const total = data.length;
  const present = data.filter((r) => r.total_hours > 0).length;
  const absent = total - present;

  /* ================= BAR CHART (SITE) ================= */
  const siteMap: any = {};
  data.forEach((r) => {
    const key = r.site_name;
    if (!siteMap[key]) siteMap[key] = 0;
    if (r.total_hours > 0) siteMap[key]++;
  });

  const siteChartData = Object.keys(siteMap).map((k) => ({
    site: k,
    present: siteMap[k],
  }));

  /* ================= LINE CHART (DATE) ================= */
  const dateMap: any = {};
  data.forEach((r) => {
    const d = r.date?.split("T")[0];
    if (!dateMap[d]) dateMap[d] = 0;
    if (r.total_hours > 0) dateMap[d]++;
  });

  const dateChartData = Object.keys(dateMap).map((d) => ({
    date: d,
    present: dateMap[d],
  }));

  /* ================= PIE ================= */
  const pieData = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen text-gray-900 space-y-6">
      {/* HEADER */}
      <div className="bg-white p-4 rounded-xl shadow flex justify-between">
        <h2 className="font-bold text-lg">Dashboard</h2>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <p>Total Employees</p>
          <h2 className="text-2xl font-bold">{total}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Present</p>
          <h2 className="text-2xl font-bold text-green-600">{present}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p>Absent</p>
          <h2 className="text-2xl font-bold text-red-600">{absent}</h2>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BAR */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="mb-3 font-semibold">Attendance by Site</h3>
          <AttendanceBySite />
          {/* <ResponsiveContainer width="100%" height={300}>
            <BarChart data={siteChartData}>
              <XAxis dataKey="site" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="present" />
            </BarChart>
          </ResponsiveContainer> */}
        </div>

        {/* LINE */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="mb-3 font-semibold">Daily Attendance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dateChartData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="present" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PIE */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="mb-3 font-semibold">Attendance Ratio</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={100} label>
              {pieData.map((_, i) => (
                <Cell key={i} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}