import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaBars, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 py-3 shadow-sm" style={{ zIndex: 10 }}>
      <div className="container-fluid">
        <button className="btn btn-light d-md-none me-3" onClick={toggleSidebar}>
          <FaBars />
        </button>
        <a className="navbar-brand fw-bold text-primary" href="#">FPMS</a>
        
        <div className="d-flex align-items-center ms-auto">
          <div className="dropdown">
            <button className="btn btn-light dropdown-toggle d-flex align-items-center gap-2 border-0" type="button" id="userDropdown" data-bs-toggle="dropdown" aria-expanded="false">
              <FaUserCircle size={24} className="text-secondary" />
              <span className="d-none d-sm-inline fw-semibold">{user?.name || 'User'}</span>
            </button>
            <ul className="dropdown-menu dropdown-menu-end border-0 shadow-sm" aria-labelledby="userDropdown">
              <li><h6 className="dropdown-header">Role: <span className="text-capitalize">{user?.role}</span></h6></li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button className="dropdown-item text-danger d-flex align-items-center gap-2" onClick={logout}>
                  <FaSignOutAlt /> Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
