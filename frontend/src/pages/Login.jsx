import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

   try {
  // Login
 const formData = new URLSearchParams();

formData.append("username", email.trim());
formData.append("password", password);

const response = await api.post(
  "/auth/login",
  formData,
  {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  }
);

  const token = response.data.access_token;

  // Save token
  localStorage.setItem("token", token);

  // Get profile
  const profileRes = await api.get("/auth/profile");

  const currentUser = profileRes.data.user;

  // Save in AuthContext
  login(token, currentUser);

  // Redirect
  if (currentUser.role === "admin") {
    navigate("/admin/dashboard");
  } else {
    navigate("/dashboard");
  }

} catch (err) {
  const message =
    err?.response?.data?.detail ||
    "Invalid email or password";

  setError(message);
}
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body p-4">
              <h3 className="mb-3">Login</h3>
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button className="btn btn-primary w-100">Login</button>
              </form>
              <p className="mt-3 mb-0">
                New here? <Link to="/register">Create account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
