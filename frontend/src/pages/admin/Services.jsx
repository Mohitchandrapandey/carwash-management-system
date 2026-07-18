import { useEffect, useState } from "react";
import api from "../../services/api";

function Services() {

  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: "",
  });

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  useEffect(() => {
    getServices();
  }, []);

  async function getServices() {

    setLoading(true);
    setError("");

    try {

      const res = await api.get("/services/");

      console.log(res.data);

      setServices(res.data.services);

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.detail ||
        "Failed to load services."
      );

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

        await api.put(
          `/services/${editingId}`,
          form
        );

        setSuccess("Service Updated Successfully.");

      } else {

        await api.post(
          "/services/",
          form
        );

        setSuccess("Service Added Successfully.");

      }

      setForm({
        name: "",
        description: "",
        price: "",
        duration: "",
      });

      setEditingId(null);

      getServices();

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.detail ||
        "Failed to save service."
      );

    }

  }

  function handleEdit(service) {

    setForm({

      name: service.name,

      description: service.description,

      price: service.price,

      duration: service.duration,

    });

    setEditingId(service.id);

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  }

  async function handleDelete(id) {

    if (!window.confirm("Delete this service?"))
      return;

    try {

      await api.delete(`/services/${id}`);

      setSuccess("Service Deleted Successfully.");

      getServices();

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.detail ||
        "Delete Failed."
      );

    }

    }
      return (
    <div className="container">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>Manage Services</h2>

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

      <div className="card shadow mb-4">

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row g-3">

              <div className="col-md-3">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Service Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-3">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-2">

                <input
                  type="number"
                  className="form-control"
                  placeholder="Price"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-2">

                <input
                  type="number"
                  className="form-control"
                  placeholder="Duration"
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-2 d-grid">

                <button
                  className="btn btn-success"
                  type="submit"
                >

                  {editingId ? "Update" : "Add Service"}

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

                <th>Name</th>

                <th>Description</th>

                <th>Price</th>

                <th>Duration</th>

                <th width="180">Action</th>

              </tr>

            </thead>

            <tbody>

              {loading && (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    Loading...
                  </td>

                </tr>

              )}

              {!loading &&
                services.length === 0 && (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    No Services Found
                  </td>

                </tr>

              )}

              {!loading &&
                services.map((service) => (

                <tr key={service.id}>

                  <td>{service.name}</td>

                  <td>{service.description}</td>

                  <td>₹{service.price}</td>

                  <td>{service.duration} min</td>

                  <td>

                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() =>
                        handleEdit(service)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(service.id)
                      }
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

export default Services;
