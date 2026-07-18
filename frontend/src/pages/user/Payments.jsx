import React, { useEffect, useState } from "react";
import api from "../../services/api";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [bookingId, setBookingId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getPayments();
  }, []);

  async function getPayments() {
    setLoading(true);

    try {
      const res = await api.get("/payments");

      console.log(res.data);

      setPayments(res.data.payments || []);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || "Failed to load payments.");
    } finally {
      setLoading(false);
    }
  }

  async function createPayment() {
    setError("");
    setSuccess("");

    try {
      await api.post("/payments", {
        booking_id: Number(bookingId),
        payment_method: paymentMethod,
      });

      setSuccess("Payment created successfully.");

      getPayments();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
          "Failed to create payment."
      );
    }
  }

  async function payBooking(id) {
    try {
      await api.post(`/payments/pay/${id}`);

      setSuccess("Payment Successful.");

      getPayments();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
          "Payment Failed."
      );
    }
  }

  return (
    <div>

      <h2 className="mb-4">Payments</h2>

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

          <h5>Create Payment</h5>

          <div className="mb-3">

            <label>Booking ID</label>

            <input
              className="form-control"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
            />

          </div>

          <div className="mb-3">

            <label>Payment Method</label>

            <select
              className="form-select"
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            >
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
              <option>Online</option>
            </select>

          </div>

          <button
            className="btn btn-primary"
            onClick={createPayment}
          >
            Create Payment
          </button>

        </div>

      </div>

      <div className="card shadow">

        <div className="table-responsive">

          <table className="table table-hover">

            <thead>

              <tr>
                <th>ID</th>
                <th>Booking</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Transaction</th>
                <th>Action</th>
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

              {!loading &&
                payments.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center"
                    >
                      No Payments Found
                    </td>
                  </tr>
                )}

              {payments.map((payment) => (

                <tr key={payment.payment_id}>

                  <td>{payment.payment_id}</td>

                  <td>{payment.booking_id}</td>

                  <td>₹{payment.amount}</td>

                  <td>{payment.payment_method}</td>

                  <td>

                    <span
                      className={`badge ${
                        payment.payment_status ===
                        "Success"
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {payment.payment_status}
                    </span>

                  </td>

                  <td>
                    {payment.transaction_id || "-"}
                  </td>

                  <td>

                    {payment.payment_status !==
                      "Success" && (
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() =>
                          payBooking(
                            payment.booking_id
                          )
                        }
                      >
                        Pay
                      </button>
                    )}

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

export default Payments;