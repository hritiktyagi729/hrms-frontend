import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await API.get("/employee_list/");
      console.log("Dashboard employees:", res.data);

      setEmployees(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      const errorMsg =
        err.response?.data?.detail ||
        err.message ||
        "Failed to load dashboard data";
      setError(errorMsg);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const totalEmployees = employees.length;
  const departments = new Set(employees.map((e) => e.department)).size;
  const recentEmployees = employees.slice(-3).reverse();

  return (
    <div className="container mt-4">

      {/* Header */}

      <div
        className="p-4 mb-4 text-white rounded shadow-sm"
        style={{
          background: "linear-gradient(135deg,#6366F1,#4F46E5)"
        }}
      >
        <h4 className="fw-bold">Welcome back, Admin 👋</h4>
        <p className="mb-0">{new Date().toDateString()}</p>
      </div>

      {/* Stats */}

      <div className="row g-3 mb-4">

        <div className="col-md-6 col-lg-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <small className="text-muted">Total Employees</small>
              <h3>{totalEmployees}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <small className="text-muted">Departments</small>
              <h3>{departments}</h3>
            </div>
          </div>
        </div>

      </div>

      {/* Main Grid */}

      <div className="row g-3">

        {/* Recent Employees */}

        <div className="col-lg-6">
          <div className="card shadow-sm">

            <div className="card-body">

              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold">Recent Employees</h5>
                <Link to="/">View All</Link>
              </div>

              {loading && <p>Loading...</p>}

              {error && (
                <p className="text-danger">{error}</p>
              )}

              {!loading && recentEmployees.length === 0 && (
                <p>No employees found.</p>
              )}

              {!loading &&
                recentEmployees.map((emp) => (
                  <div
                    key={emp.employeeId}
                    className="d-flex align-items-center mb-3"
                  >
                    <div
                      className="rounded-circle text-white d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: 40,
                        height: 40,
                        background: "#6366F1"
                      }}
                    >
                      {emp.fullName?.charAt(0)}
                    </div>

                    <div>
                      <div className="fw-bold">{emp.fullName}</div>
                      <small className="text-muted">
                        {emp.department} • {emp.employeeId}
                      </small>
                    </div>
                  </div>
                ))}

            </div>

          </div>
        </div>

        {/* Quick Actions */}

        <div className="col-lg-6">

          <div className="card shadow-sm">

            <div className="card-body">

              <h5 className="fw-bold mb-3">Quick Actions</h5>

              <Link
                to="/"
                className="text-decoration-none"
              >
                <div className="p-3 border rounded mb-3">
                  <strong>Manage Employees</strong>
                  <div className="text-muted small">
                    View employee list
                  </div>
                </div>
              </Link>

              <Link
                to="/add"
                className="text-decoration-none"
              >
                <div className="p-3 border rounded mb-3">
                  <strong>Add Employee</strong>
                  <div className="text-muted small">
                    Create a new employee
                  </div>
                </div>
              </Link>

              <Link
                to="/attendance"
                className="text-decoration-none"
              >
                <div className="p-3 border rounded">
                  <strong>Mark Attendance</strong>
                  <div className="text-muted small">
                    Track employee attendance
                  </div>
                </div>
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;