import React, { useState, useEffect } from "react";
import Layout from "../component/LayOut";
import axios from "axios";
import { Search, Plus, Pencil, Trash2, ChevronDown } from "lucide-react";

function Employee() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    email: "",
    phone: "",
    position: "",
    leads: "",
    status: "Active",
  });

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/employee?search=${search}`,
      );
      setEmployees(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "leads" ? Number(value) : value,
    });
  };

  const handleActionComplete = () => {
    setShowModal(false);
    setEditingEmployee(null);
    setFormData({
      company: "",
      email: "",
      phone: "",
      position: "",
      leads: "",
      status: "Active",
    });
    fetchEmployees();
  };

  const handleAddEmployee = async () => {
    try {
      await axios.post("http://localhost:5000/api/employee/", formData);
      handleActionComplete();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleUpdateEmployee = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/employee/${editingEmployee._id}`,
        formData,
      );
      handleActionComplete();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`http://localhost:5000/api/employee/${id}`);
      fetchEmployees();
    }
  };

  return (
    <Layout>
      <div className="p-8 bg-white min-h-screen font-sans text-gray-700">
        <div className="flex justify-between items-center mb-8">
          <div className="relative w-1/2">
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-red-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 border rounded-md">
              <span className="font-medium text-sm">John Doe</span>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-xs text-gray-500">👤</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Employee list
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#FF4D4D] hover:bg-red-600 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
          >
            <Plus size={18} />
            Add employee
          </button>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <table className="min-w-full bg-white">
            <thead className="bg-[#FFF5F5]">
 
              <tr className="text-gray-500 text-sm">
                <th className="p-4 font-medium text-left">Ser no</th>
                <th className="p-4 font-medium text-left">Company</th>
                <th className="p-4 font-medium text-left">Email</th>
                <th className="p-4 font-medium text-left">Phone</th>
                <th className="p-4 font-medium text-left">Position</th>
                <th className="p-4 font-medium text-left">Number of leads</th>
                <th className="p-4 font-medium text-left">Status</th>
                <th className="p-4 font-medium text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="9" className="p-10 text-center text-gray-400">
                    No employees found
                  </td>
                </tr>
              ) : (
                employees.map((emp, index) => (
                  <tr
                    key={emp._id}
                    className="hover:bg-gray-50 transition-colors text-sm"
                  >
                    <td className="p-4 text-gray-600">{index + 1}</td>
                    <td className="p-4 text-red-500 font-medium">
                      {emp.company}
                    </td>
                    <td className="p-4 text-gray-600">{emp.email}</td>
                    <td className="p-4 text-gray-600">{emp.phone}</td>
                    <td className="p-4 text-gray-600">{emp.position || "0"}</td>
                    <td className="p-4 text-gray-600">{emp.leads || "50"}</td>
                    <td className="p-4">
                      <div className="relative inline-block">
                        <button className="flex items-center justify-between gap-2 border border-red-400 text-red-500 px-3 py-1 rounded-full text-xs font-medium min-w-[80px]">
                          {emp.status}
                          <ChevronDown size={14} />
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-3 items-center">
                        <button
                          onClick={() => {
                            setEditingEmployee(emp);
                            setFormData(emp);
                          }}
                          className="text-red-400 hover:text-red-600 transition-colors"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(emp._id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {(showModal || editingEmployee) && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-xl w-[450px] shadow-2xl border border-gray-100">
              <h2 className="text-xl font-bold mb-6 text-gray-800">
                {editingEmployee ? "Edit Employee" : "Add New Employee"}
              </h2>
              <div className="space-y-4">
                <input
                  name="company"
                  placeholder="Company"
                  onChange={handleChange}
                  value={formData.company}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                />
                <input
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                  value={formData.email}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="phone"
                    placeholder="Phone"
                    onChange={handleChange}
                    value={formData.phone}
                    className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                  />
                  <input
                    name="position"
                    placeholder="Position"
                    onChange={handleChange}
                    value={formData.position}
                    className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                  />
                </div>
                <input
                  name="leads"
                  placeholder="Leads"
                  onChange={handleChange}
                  value={formData.leads}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                />
                <select
                  name="status"
                  onChange={handleChange}
                  value={formData.status}
                  className="w-full p-3 border border-gray-200 rounded-lg outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingEmployee(null);
                  }}
                  className="px-6 py-2 text-gray-500 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={
                    editingEmployee ? handleUpdateEmployee : handleAddEmployee
                  }
                  className="bg-red-500 text-white px-8 py-2 rounded-lg font-medium shadow-lg shadow-red-200 hover:bg-red-600 transition-all"
                >
                  {editingEmployee ? "Update" : "Save Employee"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Employee;
