import { useState } from "react";
import API from "../services/api";
import { validatePassword } from "../helpers/validators";

export default function ChangePassword() {
  const [data, setData] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};

    if (!data.currentPassword) {
      errs.currentPassword = "Current password is required";
    }

    const passErr = validatePassword(data.newPassword);
    if (passErr) errs.newPassword = passErr;

    if (data.newPassword !== data.confirmPassword) {
      errs.confirmPassword = "Passwords do not match";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await API.put("/change-password", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      });
      setSuccess(res.data.message || "Password changed successfully!");
      setData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setErrors({});
    } catch (err) {
      setErrors({ server: err.response?.data?.message || "Failed to change password" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-header bg-white">
                <h4 className="mb-0">
                  <i className="bi bi-key me-2"></i>Change Password
                </h4>
              </div>
              <div className="card-body p-4">
                {errors.server && (
                  <div className="alert alert-danger py-2">{errors.server}</div>
                )}
                {success && (
                  <div className="alert alert-success py-2">{success}</div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      className={`form-control ${errors.currentPassword ? "is-invalid" : ""}`}
                      placeholder="Enter current password"
                      value={data.currentPassword}
                      onChange={(e) => setData({ ...data, currentPassword: e.target.value })}
                    />
                    {errors.currentPassword && <div className="invalid-feedback">{errors.currentPassword}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      className={`form-control ${errors.newPassword ? "is-invalid" : ""}`}
                      placeholder="8-16 chars, 1 uppercase, 1 special char"
                      value={data.newPassword}
                      onChange={(e) => setData({ ...data, newPassword: e.target.value })}
                    />
                    {errors.newPassword && <div className="invalid-feedback">{errors.newPassword}</div>}
                    <small className="text-muted">{data.newPassword.length}/16 characters</small>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                      placeholder="Re-enter new password"
                      value={data.confirmPassword}
                      onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
                    />
                    {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                  </div>

                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-1"></span>Updating...</>
                    ) : "Update Password"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}