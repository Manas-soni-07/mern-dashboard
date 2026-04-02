const Employee = require("../model/employeList");

exports.createEmployee = async (req, res) => {
  try {
    const {company, email, phone, position, leads, status } = req.body;

    
    if ( !company || !email || !phone || !position) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const existingEmail = await Employee.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const employee = new Employee({
      company,
      email,
      phone,
      position,
      leads,
      status
    });

    const savedEmployee = await employee.save();

    res.status(201).json({
      message: "Employee created successfully",
      data: savedEmployee
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getEmployees = async (req, res) => {
  try {
    const { search } = req.query;

    let query = {};

    if (search) {
      query = {
        $or: [
          { company: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { position: { $regex: search, $options: "i" } }
        ]
      };
    }

    const employees = await Employee.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      count: employees.length,
      data: employees
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateEmployee = async (req, res) => {
  try {


    if (req.body.email) {
      const existing = await Employee.findOne({
        email: req.body.email,
        _id: { $ne: req.params.id }
      });

      if (existing) {
        return res.status(400).json({ message: "Email already in use" });
      }
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      data: updatedEmployee
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteEmployee = async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
      message: "Employee deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};