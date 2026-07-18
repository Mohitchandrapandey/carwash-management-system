import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Services() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getServices();
  }, []);

  async function getServices() {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/services");
      setServices(res.data.services || []);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail ||
          "Failed to load services."
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredServices = useMemo(() => {
    return services.filter((service) =>
      service.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [services, search]);

  function handleBook(serviceId) {
    // Next step me booking page banega
    navigate(`/bookings/new/${serviceId}`);
  }

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2 className="fw-bold">Our Services</h2>
          <p className="text-muted mb-0">
            Choose the best wash package for your car.
          </p>
        </div>

      </div>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search service..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      )}

      {!loading && filteredServices.length === 0 && (
        <div className="alert alert-warning">
          No services found.
        </div>
      )}

      <div className="row g-4">

        {filteredServices.map((service) => (

          <div
            className="col-md-6 col-lg-4"
            key={service.id}
          >

            <div className="card h-100 shadow border-0 rounded-4">

              <div className="card-body d-flex flex-column">

                <span className="badge bg-success align-self-start mb-3">
                  Available
                </span>

                <h4 className="fw-bold">
                  {service.name}
                </h4>

                <p className="text-muted flex-grow-1">
                  {service.description}
                </p>

                <h3 className="text-primary mb-3">
                  ₹{service.price}
                </h3>

                <p>
                  <strong>Duration :</strong>{" "}
                  {service.duration} min
                </p>

                <button
                  className="btn btn-primary mt-auto"
                  onClick={() => handleBook(service.id)}
                >
                  Book Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Services;