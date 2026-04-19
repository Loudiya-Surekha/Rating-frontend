import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { validateName, validateEmail, validatePassword, validateAddress } from "../helpers/validators";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    address: ""
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    const nameErr = validateName(data.name);
    if (nameErr) errs.name = nameErr;

    const emailErr = validateEmail(data.email);
    if (emailErr) errs.email = emailErr;

    const passErr = validatePassword(data.password);
    if (passErr) errs.password = passErr;

    const addrErr = validateAddress(data.address);
    if (addrErr) errs.address = addrErr;

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const register = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await API.post("/register", data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      navigate("/stores");
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-4">
      <div className="card shadow-lg" style={{ maxWidth: "500px", width: "100%" }}>
        <div className="card-body p-4">
          <h2 className="card-title text-center mb-4">
            <i className="bi bi-star-fill text-warning me-2"></i>
            Store Rating
          </h2>
          <h5 className="text-center text-muted mb-4">Create your account</h5>

          {serverError && (
            <div className="alert alert-danger py-2" role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={register} noValidate>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input
                id="name"
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Enter your full name (min 20 characters)"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              <small className="text-muted">{data.name.length}/60 characters (min 20)</small>
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                id="email"
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="Enter your email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                id="password"
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                placeholder="8-16 chars, 1 uppercase, 1 special char"
                value={data.password}
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              <small className="text-muted">{data.password.length}/16 characters (min 8)</small>
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <textarea
                id="address"
                className={`form-control ${errors.address ? "is-invalid" : ""}`}
                placeholder="Enter your address (max 400 characters)"
                value={data.address}
                onChange={(e) => setData({ ...data, address: e.target.value })}
                rows={2}
              />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
              <small className="text-muted">{data.address.length}/400 characters</small>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 mb-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Registering...
                </>
              ) : (
                "Register"
              )}
            </button>
          </form>

          <p className="text-center mb-0">
            Already have an account?{" "}
            <Link to="/" className="text-decoration-none">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}