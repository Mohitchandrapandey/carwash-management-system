import { useEffect, useState } from "react";
import api from "../../services/api";

function Payments() {

  const [payments, setPayments] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    getPayments();
  }, []);

  async function getPayments() {

    setLoading(true);

    try {

      const res = await api.get("/admin/payments");

      console.log(res.data);

      setPayments(res.data.payments);

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.detail ||
        "Failed to load payments."
      );

    } finally {

      setLoading(false);

    }

  }

    return (

    <div className="container">

      <h2 className="mb-4">
        Payments
      </h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="card shadow">

        <div className="table-responsive">

          <table className="table table-striped mb-0">

            <thead>

              <tr>

                <th>User</th>

                <th>Booking</th>

                <th>Amount</th>

                <th>Method</th>

                <th>Transaction</th>

                <th>Status</th>

                <th>Date</th>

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

              {!loading && payments.length === 0 && (

                <tr>

                  <td colSpan="7" className="text-center">
                    No Payments Found
                  </td>

                </tr>

              )}

              {!loading &&
                payments.map((payment) => (

                  <tr key={payment.payment_id}>

                    <td>{payment.user}</td>

                    <td>#{payment.booking_id}</td>

                    <td>₹{payment.amount}</td>

                    <td>{payment.payment_method}</td>

                    <td>{payment.transaction_id || "-"}</td>

                    <td>

                      <span
                        className={`badge ${
                          payment.payment_status === "Success"
                            ? "bg-success"
                            : payment.payment_status === "Pending"
                            ? "bg-warning text-dark"
                            : "bg-danger"
                        }`}
                      >
                        {payment.payment_status}
                      </span>

                    </td>

                    <td>{payment.payment_date}</td>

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