import React, { useEffect, useState } from "react";
import api from "../../services/api";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getBookings();
  }, []);

  async function getBookings() {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/bookings");

      console.log(res.data);

      setBookings(res.data.bookings || res.data || []);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
        "Failed to load bookings."
      );
    } finally {
      setLoading(false);
    }
  }

  function getBadge(status) {
    switch (status) {
      case "Pending":
        return "bg-warning text-dark";

      case "Confirmed":
        return "bg-primary";

      case "Completed":
        return "bg-success";

      case "Cancelled":
        return "bg-danger";

      default:
        return "bg-secondary";
    }
  }

  return (
    <div>

      <h2 className="mb-4">My Bookings</h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center">
          <div className="spinner-border"></div>
        </div>
      )}

      <div className="card shadow-sm">

        <div className="table-responsive">

          <table className="table table-hover mb-0">

            <thead>

              <tr>
                <th>ID</th>
                <th>Car</th>
                <th>Service</th>
                <th>Price</th>
                <th>Date</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {!loading && bookings.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No Bookings Found
                  </td>
                </tr>
              )}

              {bookings.map((booking) => (

                <tr key={booking.id || booking.booking_id}>

                  <td>
                    #{booking.id || booking.booking_id}
                  </td>

                  <td>
                    {booking.car || booking.car_name}
                  </td>

                  <td>
                    {booking.service || booking.service_name}
                  </td>

                  <td>
                    ₹{booking.price || booking.amount}
                  </td>

                  <td>
                    {booking.booking_date || booking.date}
                  </td>

                  <td>
                    <span
                      className={`badge ${getBadge(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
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

export default Bookings;