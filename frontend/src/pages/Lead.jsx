import React, { useState, useEffect } from "react";
import Layout from "../component/LayOut";
import axios from "axios";
import { Search, Plus, Pencil, Trash2, ChevronDown } from "lucide-react";

function Lead() {
  const [leads, setLeads] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    company: "",
    email: "",
    phone: "",
    tags: "",
    image: "",
    status: "New",
  });

  const fetchLeads = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/leads?search=${search}`,
      );
      setLeads(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [search]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleActionComplete = () => {
    setShowModal(false);
    setEditingLead(null);
    setFormData({
      company: "",
      email: "",
      phone: "",
      tags: "",
      image: "",
      status: "New",
    });
    fetchLeads();
  };

  const handleAddLead = async () => {
    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(",").map((t) => t.trim()),
      };
      await axios.post("http://localhost:5000/api/leads", payload);
      handleActionComplete();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const handleUpdateLead = async () => {
    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(",").map((t) => t.trim()),
      };
      await axios.put(
        `http://localhost:5000/api/leads/${editingLead._id}`,
        payload,
      );
      handleActionComplete();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      await axios.delete(`http://localhost:5000/api/leads/${id}`);
      fetchLeads();
    }
  };

  const handleEditClick = (lead) => {
    setEditingLead(lead);
    setFormData({
      company: lead.company,
      email: lead.email,
      phone: lead.phone,
      tags: lead.tags?.join(", ") || "",
      image: lead.image,
      status: lead.status,
    });
    setShowModal(true);
  };

  return (
    <Layout>
      <div className="p-8 bg-white min-h-screen font-sans text-gray-700">
        <div className="flex justify-between items-center mb-8">
          <div className="relative w-1/2">
            <input
              type="text"
              placeholder="Search leads..."
              className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-red-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 border rounded-md">
              <span className="font-medium text-sm">Admin User</span>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                👤
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Leads</h1>
          <button
            onClick={() => {
              setShowModal(true);
              setEditingLead(null);
            }}
            className="bg-[#FF4D4D] hover:bg-red-600 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
          >
            <Plus size={18} />
            Add Lead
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
                <th className="p-4 font-medium text-left">Tags</th>
                <th className="p-4 font-medium text-left">Status</th>
                <th className="p-4 font-medium text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-10 text-center text-gray-400">
                    No leads found
                  </td>
                </tr>
              ) : (
                leads.map((lead, index) => (
                  <tr
                    key={lead._id}
                    className="hover:bg-gray-50 transition-colors text-sm"
                  >
                    <td className="p-4 text-gray-600">{index + 1}</td>
                    <td className="p-4 text-red-500 font-medium">
                      {lead.company}
                    </td>
                    <td className="p-4 text-gray-600">{lead.email}</td>
                    <td className="p-4 text-gray-600">{lead.phone}</td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {lead.tags?.map((tag, i) => (
                          <span
                            key={i}
                            className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] uppercase font-bold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <button className="flex items-center justify-between gap-2 border border-red-400 text-red-500 px-3 py-1 rounded-full text-xs font-medium min-w-[90px]">
                        {lead.status}
                        <ChevronDown size={14} />
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-3 items-center">
                        <button
                          onClick={() => handleEditClick(lead)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(lead._id)}
                          className="text-red-500 hover:text-red-700"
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

        {showModal && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-xl w-[450px] shadow-2xl border border-gray-100">
              <h2 className="text-xl font-bold mb-6 text-gray-800">
                {editingLead ? "Edit Lead" : "Add New Lead"}
              </h2>
              <div className="space-y-4">
                <input
                  name="company"
                  placeholder="Company Name"
                  onChange={handleChange}
                  value={formData.company}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                />
                <input
                  name="email"
                  placeholder="Email Address"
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
                    name="image"
                    placeholder="Image URL"
                    onChange={handleChange}
                    value={formData.image}
                    className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                  />
                </div>
                <input
                  name="tags"
                  placeholder="Tags (e.g. tech, urgent, follow-up)"
                  onChange={handleChange}
                  value={formData.tags}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-100 outline-none"
                />
                <select
                  name="status"
                  onChange={handleChange}
                  value={formData.status}
                  className="w-full p-3 border border-gray-200 rounded-lg outline-none bg-white"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingLead(null);
                  }}
                  className="px-6 py-2 text-gray-500 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={editingLead ? handleUpdateLead : handleAddLead}
                  className="bg-red-500 text-white px-8 py-2 rounded-lg font-medium shadow-lg shadow-red-200 hover:bg-red-600 transition-all"
                >
                  {editingLead ? "Update" : "Save Lead"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Lead;
