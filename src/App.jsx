import { useEffect, useState } from "react";

function App() {
  const API_URL = "https://ems-backend-3-812o.onrender.com/employees";

  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    department: "",
    salary: "",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");

  // Fetch Employees
  const getEmployees = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setEmployees(data);
  };

  useEffect(() => {
    getEmployees();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or Update Employee
  const addEmployee = async (e) => {
    e.preventDefault();

    if (editId) {
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      setEditId(null);
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
    }

    setFormData({
      name: "",
      department: "",
      salary: "",
    });

    getEmployees();
  };

  // Delete Employee
  const deleteEmployee = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    getEmployees();
  };

  // Edit Employee
  const editEmployee = (employee) => {
    setEditId(employee.id);

    setFormData({
      name: employee.name,
      department: employee.department,
      salary: employee.salary,
    });
  };

  // Search + Filter
  const filteredEmployees = employees.filter((employee) => {
    return (
      employee.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterDepartment === "" ||
        employee.department === filterDepartment)
    );
  });

  // Department List
  const departments = [...new Set(employees.map((e) => e.department))];

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <form onSubmit={addEmployee} className="form">
        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      {/* Search & Filter */}

      <div className="controls">
        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
        >
          <option value="">All Departments</option>

          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <h3 className="count">
        Total Employees: {filteredEmployees.length}
      </h3>

      <div className="employee-grid">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((employee) => (
            <div key={employee.id} className="card">
              <h3>{employee.name}</h3>

              <p>
                <strong>Department:</strong> {employee.department}
              </p>

              <p>
                <strong>Salary:</strong> ₹{employee.salary}
              </p>

              <button
                className="edit-btn"
                onClick={() => editEmployee(employee)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteEmployee(employee.id)}
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <h2>No Employees Found</h2>
        )}
      </div>
    </div>
  );
}

export default App;