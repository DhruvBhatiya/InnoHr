"use client";

import { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";


type RecordType = {
  worker_id: string;
  worker_name: string;
  site_name: string;
  date: string;
  worker_role: string;
  total_hours: number;
};

export default function AttendancePage() {
  const [sites, setSites] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [siteMap, setSiteMap] = useState<any>({});

  const [selectedSite, setSelectedSite] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [records, setRecords] = useState<RecordType[]>([]);
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImZiNjNhYWIxLTM3ZWItNDdhOC1hNTVhLTU0MDNkMGI4NjM1OSIsIm1vYmlsZV9udW1iZXIiOiI4MDAwMTMyODI3IiwiY291bnRyeV9jb2RlIjoiKzkxIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzc2MzMzOTU3LCJleHAiOjE3NzY5Mzg3NTd9.UrhtHq3zsQu6eFSyUsMNfLQTNkiyV_EKEJHsDwNFpB0";
  const BASE_URL = "http://80.225.250.188:3000";

  /* ================= FETCH SITES ================= */
  useEffect(() => {
    fetchSites();
  }, []);

  const fetchSites = async () => {
    try {
      const res = await fetch(`${BASE_URL}/sites/all`, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        cache: "no-store",
      });

      const data = await res.json();
      const sitesData = data.data?.sites || [];

      const map: any = {};
      sitesData.forEach((s: any) => {
        map[s.name] = s.id;
      });

      setSites(sitesData);
      setSiteMap(map);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= FETCH USERS ================= */
  const fetchUsers = async (siteName: string) => {
    const siteId = siteMap[siteName];
    if (!siteId) return;

    try {
      const res = await fetch(
        `${BASE_URL}/sites/${siteId}/workers?t=${Date.now()}`,
        {
          headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
          cache: "no-store",
        }
      );

      const data = await res.json();
      setUsers(data.data?.workers || []);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= SEARCH ================= */
  const searchData = async () => {
    if (!startDate || !endDate) {
      alert("Start & End date required");
      return;
    }

    try {
      setLoading(true);

      const siteId = siteMap[selectedSite];
      const url = `${BASE_URL}/attendance/filter?siteId=${siteId || ""}&workerId=${selectedUser || ""}&startDate=${startDate}&endDate=${endDate}`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
        cache: "no-store",
      });

      const data = await res.json();
      setRecords(data.data?.records || []);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= RESET ================= */
  const resetForm = () => {
    setSelectedSite("");
    setSelectedUser("");
    setStartDate("");
    setEndDate("");
    setRecords([]);
    setUsers([]);
  };

  /* ================= PAGINATION ================= */
  const paginatedData = records.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const totalPages = Math.ceil(records.length / rowsPerPage);

  return (
    <div className="p-6 11max-w-6xl 11mx-auto space-y-6 bg-gray-100 min-h-screen">
      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h1 className="text-xl font-semibold mb-4">Time & Attendance</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* SITE */}
          <select
            value={selectedSite}
            onChange={(e) => {
              setSelectedSite(e.target.value);
              fetchUsers(e.target.value);
            }}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white 
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
transition duration-200 shadow-sm hover:border-gray-400"
          >
            <option value="">Select Site</option>
            {sites.map((s: any) => (
              <option key={s.id}>{s.name}</option>
            ))}
          </select>

          <Autocomplete
  options={sites}
  getOptionLabel={(option: any) => option.name || ""}
  onChange={(event, value: any) => {
    setSelectedSite(value?.name || "");
    fetchUsers(value?.name);
  }}
  renderInput={(params) => (
    <TextField {...params} label="Select Site" />
  )}
/>


          {/* USER */}
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white 
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
transition duration-200 shadow-sm hover:border-gray-400"
          >
            <option value="">Select User</option>
            {users.map((u: any) => (
              <option key={u.id} value={u.id}>
                {u.name || u.username}
              </option>
            ))}
          </select>

          {/* <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white 
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
transition duration-200 shadow-sm hover:border-gray-400"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white 
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
transition duration-200 shadow-sm hover:border-gray-400"
          /> */}


      

  {/* FROM DATE */}
  <div className="relative">
    <input
      type="date"
      value={startDate}
      placeholder=""
      onChange={(e) => setStartDate(e.target.value)}
      className="peer w-full px-4 pt-5 pb-2 rounded-xl border border-gray-300 bg-white 
      focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
    <label className="absolute left-3 top-2 text-sm text-gray-500 
    peer-focus:text-indigo-500 transition">
      From Date
    </label>
  </div>

  {/* TO DATE */}
  <div className="relative">
    <input
      type="date"
      value={endDate}
      onChange={(e) => setEndDate(e.target.value)}
      className="peer w-full px-4 pt-5 pb-2 rounded-xl border border-gray-300 bg-white 
      focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
    <label className="absolute left-3 top-2 text-sm text-gray-500 
    peer-focus:text-indigo-500 transition">
      To Date
    </label>
  </div>



        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={searchData}
            className="bg-indigo-500 text-white px-4 py-2 rounded"
          >
            Search
          </button>

          <button
            onClick={resetForm}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Reset
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white p-4 rounded-xl shadow relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60">
            Loading...
          </div>
        )}

        <table className="w-full ">
          <thead className="bg-gray-100">
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Site</th>
              <th>Date</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((r, i) => {
                const status = r.total_hours > 0 ? "Present" : "Absent";

                return (
                  <tr key={i}>
                    <td>{r.worker_id}</td>
                    <td>{r.worker_name}</td>
                    <td>{r.site_name}</td>
                    <td>{r.date?.split("T")[0]}</td>
                    <td>{r.worker_role}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded text-sm ${status === "Present"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                          }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="text-center">
                  No data
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="text-center mt-3">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`mx-1 px-2 py-1 border ${currentPage === i + 1 ? "bg-indigo-500 text-white" : ""
                }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <footer className="text-center text-black">
        © 2026 InnoHR
      </footer>
    </div>
  );
}