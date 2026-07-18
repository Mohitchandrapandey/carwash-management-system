import React, { useEffect, useState } from "react";
import api from "../../services/api";

function Cars() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    brand: "",
    model: "",
    number_plate: "",
    color: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getCars();
  }, []);

  async function getCars() {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/cars");

      console.log("Cars Response:", res.data);

      setCars(res.data.cars || []);
    } catch (err) {
      console.error(err);
      const detail = err.response?.data?.detail;

      if (Array.isArray(detail)) {
        setError(detail.map((e) => e.msg).join(", "));
      } else {
        setError(detail || "Failed to save car.");
      }
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await api.put(`/cars/${editingId}`, form);
        setSuccess("Car updated successfully.");
      } else {
        await api.post("/cars", form);
        setSuccess("Car added successfully.");
      }

      setForm({
        brand: "",
        model: "",
        number_plate: "",
        color: "",
      });

      setEditingId(null);

      await getCars();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail || "Failed to save car."
      );
    }
  }

  function handleEdit(car) {
    setForm({
      brand: car.brand,
      model: car.model,
      number_plate: car.number_plate,
      color: car.color,
    });

    setEditingId(car.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this car?")) return;

    try {
      await api.delete(`/cars/${id}`);

      setSuccess("Car deleted successfully.");

      await getCars();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail || "Delete failed."
      );
    }
  }

  return (
    <div className="container">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Cars</h2>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <div className="card mb-4 shadow">
        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row g-3">

              <div className="col-md-3">
                <input
                  type="text"
                  name="brand"
                  className="form-control"
                  placeholder="Brand"
                  value={form.brand}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <input
                  type="text"
                  name="model"
                  className="form-control"
                  placeholder="Model"
                  value={form.model}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <input
                  type="text"
                  name="number_plate"
                  className="form-control"
                  placeholder="Number Plate"
                  value={form.number_plate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  type="text"
                  name="color"
                  className="form-control"
                  placeholder="Color"
                  value={form.color}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-1 d-grid">
                <button
                  className="btn btn-success"
                  type="submit"
                >
                  {editingId ? "Update" : "Add"}
                </button>
              </div>

            </div>

          </form>

        </div>
      </div>

      <div className="card shadow">

        <div className="table-responsive">

          <table className="table table-striped mb-0">

            <thead>
              <tr>
                <th>Brand</th>
                <th>Model</th>
                <th>Number Plate</th>
                <th>Color</th>
                <th width="180">Action</th>
              </tr>
            </thead>

            <tbody>

              {loading && (
                <tr>
                  <td colSpan="5" className="text-center">
                    Loading...
                  </td>
                </tr>
              )}

              {!loading && cars.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">
                    No Cars Found
                  </td>
                </tr>
              )}

              {!loading &&
                cars.map((car) => (
                  <tr key={car.id}>

                    <td>{car.brand}</td>

                    <td>{car.model}</td>

                    <td>{car.number_plate}</td>

                    <td>{car.color}</td>

                    <td>

                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() => handleEdit(car)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(car.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Cars;