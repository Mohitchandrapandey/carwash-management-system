import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function CreateBooking() {

  const { serviceId } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [cars, setCars] = useState([]);

  const [carId, setCarId] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {

    try {

      const serviceRes = await api.get(`/services/${serviceId}`);
      const carsRes = await api.get("/cars");

      setService(serviceRes.data);
      setCars(carsRes.data.cars || []);

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.detail ||
        "Failed to load booking data."
      );

    } finally {

      setLoading(false);

    }
  }

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (

    <div className="container">

      <h2 className="mb-4">
        Book Service
      </h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {service && (

        <div className="card shadow border-0 rounded-4">

          <div className="card-body">

            <h3 className="fw-bold">
              {service.name}
            </h3>

            <p className="text-muted">
              {service.description}
            </p>

            <h4 className="text-primary">
              ₹{service.price}
            </h4>

            <p>
              <strong>Duration :</strong> {service.duration} min
            </p>

            <hr />

            <div className="mb-3">

              <label className="form-label">
                Select Car
              </label>

              <select
                className="form-select"
                value={carId}
                onChange={(e) =>
                  setCarId(e.target.value)
                }
              >

                <option value="">
                  Choose Your Car
                </option>

                {cars.map((car) => (

                  <option
                    key={car.id}
                    value={car.id}
                  >
                    {car.brand} {car.model}
                    {" - "}
                    {car.number_plate}
                  </option>

                ))}

              </select>

            </div>

            <div className="mb-3">

              <label className="form-label">
                Booking Date
              </label>

              <input
                type="date"
                className="form-control"
                value={bookingDate}
                onChange={(e) =>
                  setBookingDate(e.target.value)
                }
              />

            </div>

            <div className="mb-4">

              <label className="form-label">
                Booking Time
              </label>

              <input
                type="time"
                className="form-control"
                value={bookingTime}
                onChange={(e) =>
                  setBookingTime(e.target.value)
                }
              />

            </div> 

                        <button
              className="btn btn-success w-100"
              onClick={handleBooking}
              disabled={saving}
            >
              {saving
                ? "Creating Booking..."
                : "Confirm Booking"}
            </button>

          </div>

        </div>

      )}

    </div>

  );

  async function handleBooking() {

    if (!carId) {
      alert("Please select your car.");
      return;
    }

    if (!bookingDate) {
      alert("Please select booking date.");
      return;
    }

    if (!bookingTime) {
      alert("Please select booking time.");
      return;
    }

    try {

      setSaving(true);

      await api.post("/bookings", {

        car_id: Number(carId),

        service_id: Number(serviceId),

        booking_date: bookingDate,

        booking_time: bookingTime,

      });

      alert("Booking Created Successfully");

      navigate("/bookings");

    } catch (err) {

      console.error(err);

      alert(

        err.response?.data?.detail ||

        "Booking Failed"

      );

    } finally {

      setSaving(false);

    }

  }

}

export default CreateBooking;
