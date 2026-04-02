const Lead = require("../model/lead");


exports.createLead = async (req, res) => {
  try {
    const { company, email, phone, tags, image, status, employee } = req.body;

    if (!company || !email || !phone) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const lead = new Lead({
      company,
      email,
      phone,
      tags,
      image,
      status,
      employee
    });

    const savedLead = await lead.save();

    res.status(201).json({
      message: "Lead created successfully",
      data: savedLead
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().populate("employee", "company email");

    res.status(200).json({
      count: leads.length,
      data: leads
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate("employee");

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.status(200).json(lead);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateLead = async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.status(200).json({
      message: "Lead updated successfully",
      data: updatedLead
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteLead = async (req, res) => {
  try {
    const deletedLead = await Lead.findByIdAndDelete(req.params.id);

    if (!deletedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.status(200).json({
      message: "Lead deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};