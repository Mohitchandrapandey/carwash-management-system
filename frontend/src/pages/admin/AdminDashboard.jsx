import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState({
    total_users: 0,
    total_cars: 0,
    total_services: 0,
    total_bookings: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard();
  }, []);

  async function getDashboard() {
    try {
      const res = await api.get("/admin/dashboard");

      console.log(res.data);

      setDashboard(res.data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
        "Failed to load Admin Dashboard."
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
      </div>
    );
  }

  return (
    <div>

      <h2 className="mb-4">Admin Dashboard</h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Users</h5>
              <h2>{dashboard.total_users}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Cars</h5>
              <h2>{dashboard.total_cars}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Services</h5>
              <h2>{dashboard.total_services}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Bookings</h5>
              <h2>{dashboard.total_bookings}</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="row g-4 mt-3">

        <div className="col-md-3">
          <div className="card border-warning">
            <div className="card-body text-center">
              <h6>Pending</h6>
              <h3>{dashboard.pending}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-primary">
            <div className="card-body text-center">
              <h6>Confirmed</h6>
              <h3>{dashboard.confirmed}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-success">
            <div className="card-body text-center">
              <h6>Completed</h6>
              <h3>{dashboard.completed}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-danger">
            <div className="card-body text-center">
              <h6>Cancelled</h6>
              <h3>{dashboard.cancelled}</h3>
            </div>
          </div>
        </div>

      </div>

      <div className="row mt-5">

        <div className="col-md-4">

          <div className="card shadow-sm">

            <div className="card-body">

              <h5>Users</h5>

              <p>Manage all registered users.</p>

              <Link
                to="/admin/users"
                className="btn btn-outline-primary"
              >
                View Users
              </Link>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow-sm">

            <div className="card-body">

              <h5>Bookings</h5>

              <p>Manage all customer bookings.</p>

              <Link
                to="/admin/bookings"
                className="btn btn-outline-primary"
              >
                View Bookings
              </Link>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow-sm">

            <div className="card-body">

              <h5>Dashboard</h5>

              <p>Back to User Dashboard.</p>

              <Link
                to="/dashboard"
                className="btn btn-outline-primary"
              >
                User Dashboard
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;