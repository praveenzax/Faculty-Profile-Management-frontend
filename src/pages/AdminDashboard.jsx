import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { getFacultyList, getLeaveRequests } from '../services/api';
import { useEffect } from 'react';

// Mock sub-components for Admin
const FacultyManagement = () => {
  const [faculty, setFaculty] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getFacultyList().then(res => setFaculty(res.data));
  }, []);

  const filtered = faculty.filter(f => 
    f.name.toLowerCase().includes(search.toLowerCase()) || 
    f.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="glass-card p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold m-0 text-primary">Faculty Management</h4>
        <input 
          type="text" 
          className="form-control w-25 rounded-pill px-4 bg-light border-0" 
          placeholder="Search faculty..." 
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(f => (
              <tr key={f.id}>
                <td>{f.id}</td>
                <td className="fw-semibold">{f.name}</td>
                <td>{f.department}</td>
                <td><span className="badge bg-info text-dark rounded-pill">{f.designation}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline-primary rounded-pill px-3">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const LeaveApprovals = () => {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    getLeaveRequests().then(res => setLeaves(res.data));
  }, []);

  return (
    <div className="glass-card p-4">
      <h4 className="fw-bold mb-4 text-primary">Leave Approvals</h4>
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Faculty Name</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map(l => (
              <tr key={l.id}>
                <td className="fw-semibold">{l.facultyName}</td>
                <td>{l.type}</td>
                <td>{l.dates}</td>
                <td>
                  <span className={`badge rounded-pill ${l.status === 'Pending' ? 'bg-warning text-dark' : 'bg-success'}`}>
                    {l.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-success rounded-pill px-3 me-2">Approve</button>
                  <button className="btn btn-sm btn-danger rounded-pill px-3">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Reports = () => (
  <div className="glass-card p-4 text-center py-5">
    <h4 className="fw-bold text-muted mb-3">Report Generation</h4>
    <p className="text-secondary">Select metrics to generate detailed reports.</p>
    <button className="btn btn-primary rounded-pill px-4 mt-2">Generate Faculty Report</button>
  </div>
);

const AdminDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex bg-light min-vh-100">
      <Sidebar isSidebarOpen={isSidebarOpen} />
      <div className="main-content flex-grow-1 w-100">
        <Navbar toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
        <div className="container-fluid py-4">
          <Routes>
            <Route path="/" element={<FacultyManagement />} />
            <Route path="leaves" element={<LeaveApprovals />} />
            <Route path="reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="" />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
