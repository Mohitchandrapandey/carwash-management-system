import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function Dashboard() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState({
    cars: 0,
    bookings: 0,
    services: 0,
    pending: 0,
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
      const res = await api.get("/dashboard");

      console.log(res.data);

      setDashboard({
        cars: res.data.cars,
        bookings: res.data.bookings,
        services: res.data.services,
        pending: res.data.pending,
        completed: res.data.completed,
        cancelled: res.data.cancelled,
      });
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail ||
        "Failed to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  }

  const stats = [
    {
      icon: "🚘",
      title: "Cars",
      value: dashboard.cars,
      description: "Registered Cars",
      to: "/cars",
      button: "View Cars",
    },
    {
      icon: "📅",
      title: "Bookings",
      value: dashboard.bookings,
      description: "Total Bookings",
      to: "/bookings",
      button: "View Bookings",
    },
    {
      icon: "🧽",
      title: "Services",
      value: dashboard.services,
      description: "Available Services",
      to: "/services",
      button: "View Services",
    },
  ];

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
      </div>
    );
  }

  return (
    <div>

      <div className="welcome-card mb-4">

        <div>

          <p className="text-uppercase text-muted mb-2">
            Dashboard
          </p>

          <h2>
            Welcome {user?.name || "User"} 👋
          </h2>

          <p className="text-muted">
            Manage your complete Car Wash System.
          </p>

        </div>

      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="row g-4 mb-4">

        {stats.map((item) => (

          <div className="col-md-4" key={item.title}>

            <div className="card shadow h-100">

              <div className="card-body">

                <h1>{item.icon}</h1>

                <h5>{item.title}</h5>

                <h2>{item.value}</h2>

                <p>{item.description}</p>

                <Link
                  className="btn btn-outline-primary"
                  to={item.to}
                >
                  {item.button}
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="row g-4">

        <div className="col-md-4">

          <div className="card shadow">

            <div className="card-body">

              <h5>Pending</h5>

              <h2 className="text-warning">
                {dashboard.pending}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow">

            <div className="card-body">

              <h5>Completed</h5>

              <h2 className="text-success">
                {dashboard.completed}
              </h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow">

            <div className="card-body">

              <h5>Cancelled</h5>

              <h2 className="text-danger">
                {dashboard.cancelled}
              </h2>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;