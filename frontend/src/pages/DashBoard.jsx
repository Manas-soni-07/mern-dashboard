import React, { useEffect, useState } from "react";
import Layout from "../component/LayOut";
import axios from "axios";

function Dashboard() {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [leadCount, setLeadCount] = useState(0);

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employee");
      setEmployeeCount(res.data.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch Leads
  const fetchLeads = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/leads");
      setLeadCount(res.data.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchLeads();
  }, []);

  return (
    <Layout>
      <div className="p-2 bg-gray-100 min-h-screen">
        <div className="p-6">
          <h1 className="text-2xl font-bold ">Dashboard</h1>
          <p className="text-[45px] text-bold">CRM Admin Dashboard</p>
          <p>Total number of Subadmin in CRM.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-transparent rounded-[30px] border-2 border-gray-400 text-[#2C2C2C] p-6 w-[360px]">
            <h2 className="text-xl font-bold ">Total Employees</h2>
            <p>Total number of employees in CRM.</p>
            <p className="text-3xl mt-4 text-[45px] font-bold">
              {employeeCount}
            </p>
          </div>

          <div className="bg-transparent rounded-[30px] border-2 border-gray-400 text-[#2C2C2C] p-6 w-[360px]">
            <h2 className="text-xl font-bold">Total Leads</h2>
            <p>Total number of leads in CRM.</p>
            <p className="text-3xl mt-4 text-[45px] font-bold">{leadCount}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
