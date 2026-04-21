import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import SortableHeader from "../components/SortableHeader.jsx";
import { validateName, validateEmail, validatePassword, validateAddress } from "../helpers/validators";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", address: "", role: "USER" });
  const [formErrors, setFormErrors] = useState({});
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState("");

  // Filters
  const [filterName, setFilterName] = useState("");
  const [filterEmail, setFilterEmail] = useState("");
  const [filterAddress, setFilterAddress] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (filterName) params.name = filterName;
      if (filterEmail) params.email = filterEmail;
      if (filterAddress) params.address = filterAddress;
      if (filterRole) params.role = filterRole;
      if (sortBy) {
        params.sortBy = sortBy;
        params.sortOrder = sortOrder;
      }
      const res = await API.get("/admin/users", { params });
      setUsers(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [filterName, filterEmail, filterAddress, filterRole, sortBy, sortOrder]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSort = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  const validateForm = () => {
    const errs = {};
    const nameErr = validateName(formData.name);
    if (nameErr) errs.name = nameErr;
    const emailErr = validateEmail(formData.email);
    if (emailErr) errs.email = emailErr;
    const passErr = validatePassword(formData.password);
    if (passErr) errs.password = passErr;
    const addrErr = validateAddress(formData.address);
    if (addrErr) errs.address = addrErr;
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setFormSuccess("");
    if (!validateForm()) return;

    setFormLoading(true);
    try {
      await API.post("/admin/users", formData);
      setFormSuccess("User created successfully!");
      setFormData({ name: "", email: "", password: "", address: "", role: "USER" });
      setFormErrors({});
      fetchUsers();
      setTimeout(() => {
        setShowModal(false);
        setFormSuccess("");
      }, 1500);
    } catch (err) {
      setFormErrors({ server: err.response?.data?.message || "Failed to create user" });
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f5f7fa" }}>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="mb-0">
            <i className="bi bi-people me-2"></i>Users
          </h3>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <i className="bi bi-plus-circle me-1"></i>Add User
          </button>
        </div>

        {/* Filters */}
        <div className="filter-section">
          <div className="row g-2">
            <div className="col-md-3">
              <input type="text" className="form-control form-control-sm" placeholder="Filter by name"
                value={filterName} onChange={(e) => setFilterName(e.target.value)} />
            </div>
            <div className="col-md-3">
              <input type="text" className="form-control form-control-sm" placeholder="Filter by email"
                value={filterEmail} onChange={(e) => setFilterEmail(e.target.value)} />
            </div>
            <div className="col-md-2">
              <input type="text" className="form-control form-control-sm" placeholder="Filter by address"
                value={filterAddress} onChange={(e) => setFilterAddress(e.target.value)} />
            </div>
            <div className="col-md-2">
              <select className="form-select form-select-sm" value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
                <option value="">All Roles</option>
                <option value="ADMIN">Admin</option>
                <option value="USER">Normal User</option>
                <option value="OWNER">Store Owner</option>
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-sm btn-outline-secondary w-100" onClick={() => {
                setFilterName(""); setFilterEmail(""); setFilterAddress(""); setFilterRole("");
              }}>
                <i className="bi bi-x-circle me-1"></i>Clear
              </button>
            </div>
          </div>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="table-responsive bg-white rounded shadow-sm">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <SortableHeader label="Name" field="name" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
                  <SortableHeader label="Email" field="email" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
                  <th>Address</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan="5" className="text-center text-muted py-4">No users found</td></tr>
                ) : (
                  users.map((user) => (
                    <tr key={user._id}>
                      <td className="fw-semibold">{user.name}</td>
                      <td>{user.email}</td>
                      <td className="text-muted">{user.address || "—"}</td>
                      <td>
                        <span className={`badge ${
                          user.role === "ADMIN" ? "bg-danger" :
                          user.role === "OWNER" ? "bg-info" : "bg-secondary"
                        }`}>
                          {user.role}
                        </span>
                        {user.storeInfo && (
                          <span className="badge bg-warning text-dark ms-1">
                            ★ {user.storeInfo.storeRating}
                          </span>
                        )}
                      </td>
                      <td>
                        <Link to={`/admin/users/${user._id}`} className="btn btn-sm btn-outline-primary">
                          <i className="bi bi-eye me-1"></i>View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Add User Modal */}
        {showModal && (
          <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title"><i className="bi bi-person-plus me-2"></i>Add New User</h5>
                  <button type="button" className="btn-close" onClick={() => { setShowModal(false); setFormErrors({}); setFormSuccess(""); }}></button>
                </div>
                <form onSubmit={handleAddUser} noValidate>
                  <div className="modal-body">
                    {formErrors.server && <div className="alert alert-danger py-2">{formErrors.server}</div>}
                    {formSuccess && <div className="alert alert-success py-2">{formSuccess}</div>}

                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input type="text" className={`form-control ${formErrors.name ? "is-invalid" : ""}`}
                        placeholder="Min 20 characters, max 60"
                        value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                      {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
                      <small className="text-muted">{formData.name.length}/60</small>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input type="email" className={`form-control ${formErrors.email ? "is-invalid" : ""}`}
                        placeholder="user@example.com"
                        value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                      {formErrors.email && <div className="invalid-feedback">{formErrors.email}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input type="password" className={`form-control ${formErrors.password ? "is-invalid" : ""}`}
                        placeholder="8-16 chars, 1 uppercase, 1 special"
                        value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                      {formErrors.password && <div className="invalid-feedback">{formErrors.password}</div>}
                      <small className="text-muted">{formData.password.length}/16</small>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Address</label>
                      <textarea className={`form-control ${formErrors.address ? "is-invalid" : ""}`}
                        placeholder="Max 400 characters" rows={2}
                        value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                      {formErrors.address && <div className="invalid-feedback">{formErrors.address}</div>}
                      <small className="text-muted">{formData.address.length}/400</small>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Role</label>
                      <select className="form-select" value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                        <option value="USER">Normal User</option>
                        <option value="ADMIN">Admin</option>
                        <option value="OWNER">Store Owner</option>
                      </select>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); setFormErrors({}); setFormSuccess(""); }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={formLoading}>
                      {formLoading ? (
                        <><span className="spinner-border spinner-border-sm me-1"></span>Creating...</>
                      ) : "Create User"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}