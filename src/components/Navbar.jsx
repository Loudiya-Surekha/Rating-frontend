import { useNavigate, Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <Link className="navbar-brand" to={
          role === "ADMIN" ? "/admin/dashboard" :
          role === "OWNER" ? "/owner/dashboard" : "/stores"
        }>
          <i className="bi bi-star-fill text-warning me-2"></i>
          Store Rating
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {role === "ADMIN" && (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/admin/dashboard")}`} to="/admin/dashboard">
                    <i className="bi bi-speedometer2 me-1"></i>Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/admin/users")}`} to="/admin/users">
                    <i className="bi bi-people me-1"></i>Users
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/admin/stores")}`} to="/admin/stores">
                    <i className="bi bi-shop me-1"></i>Stores
                  </Link>
                </li>
              </>
            )}
            {role === "USER" && (
              <li className="nav-item">
                <Link className={`nav-link ${isActive("/stores")}`} to="/stores">
                  <i className="bi bi-shop me-1"></i>Stores
                </Link>
              </li>
            )}
            {role === "OWNER" && (
              <li className="nav-item">
                <Link className={`nav-link ${isActive("/owner/dashboard")}`} to="/owner/dashboard">
                  <i className="bi bi-speedometer2 me-1"></i>Dashboard
                </Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/change-password")}`} to="/change-password">
                <i className="bi bi-key me-1"></i>Change Password
              </Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-outline-light btn-sm ms-2" onClick={logout}>
                <i className="bi bi-box-arrow-right me-1"></i>Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
