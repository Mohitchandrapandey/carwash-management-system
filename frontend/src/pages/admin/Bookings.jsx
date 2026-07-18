import { useEffect, useState } from "react";
import api from "../../services/api";

function Bookings() {

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  useEffect(() => {
    getBookings();
  }, []);

  async function getBookings() {

    setLoading(true);

    try {

      const res = await api.get("/admin/bookings");

      console.log(res.data);

      setBookings(res.data.bookings);

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.detail ||
        "Failed to load bookings."
      );

    } finally {

      setLoading(false);

    }

  }

  async function updateStatus(id, status) {

    try {

      await api.put(
        `/admin/bookings/${id}`,
        {
          status: status,
        }
      );

      setSuccess("Booking Updated Successfully");

      getBookings();

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.detail ||
        "Update Failed"
      );

    }

  }

    return (
    <div className="container">

      <h2 className="mb-4">Bookings</h2>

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

      <div className="card shadow">

        <div className="table-responsive">

          <table className="table table-striped mb-0">

            <thead>

              <tr>

                <th>User</th>

                <th>Car</th>

                <th>Service</th>

                <th>Date</th>

                <th>Time</th>

                <th>Status</th>

                <th width="220">Action</th>

              </tr>

            </thead>

            <tbody>

              {loading && (

                <tr>

                  <td colSpan="7" className="text-center">
                    Loading...
                  </td>

                </tr>

              )}

              {!loading && bookings.length === 0 && (

                <tr>

                  <td colSpan="7" className="text-center">
                    No Bookings Found
                  </td>

                </tr>

              )}

              {!loading &&
                bookings.map((booking) => (

                  <tr key={booking.booking_id}>

                    <td>{booking.user}</td>

                    <td>{booking.car}</td>

                    <td>{booking.service}</td>

                    <td>{booking.booking_date}</td>

                    <td>{booking.booking_time}</td>

                    <td>

                      <span
                        className={`badge ${
                          booking.status === "Completed"
                            ? "bg-success"
                            : booking.status === "Pending"
                            ? "bg-warning text-dark"
                            : booking.status === "Cancelled"
                            ? "bg-danger"
                            : booking.status === "Confirmed"
                            ? "bg-primary"
                            : "bg-info"
                        }`}
                      >
                        {booking.status}
                      </span>

                    </td>

                    <td>

                      <select
                        className="form-select form-select-sm"
                        defaultValue={booking.status}
                        onChange={(e) =>
                          updateStatus(
                            booking.booking_id,
                            e.target.value
                          )
                        }
                      >

                        <option>Pending</option>

                        <option>Confirmed</option>

                        <option>In Progress</option>

                        <option>Completed</option>

                        <option>Cancelled</option>

                      </select>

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