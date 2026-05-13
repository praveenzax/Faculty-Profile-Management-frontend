import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import CustomModal from '../components/CustomModal';
import { getFacultyProfile, getPublications, addPublication, applyLeave, getLeaveRequests } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaUpload, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getFacultyProfile(1).then(res => setProfile(res.data));
  }, []);

  if (!profile) return <div>Loading profile...</div>;

  return (
    <div className="glass-card p-5">
      <div className="row align-items-center mb-4">
        <div className="col-auto">
          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold fs-1" style={{ width: '100px', height: '100px' }}>
            {profile.name.charAt(0)}
          </div>
        </div>
        <div className="col">
          <h2 className="fw-bold mb-1">{profile.name}</h2>
          <p className="text-muted fs-5 mb-0">{profile.designation}</p>
          <span className="badge bg-light text-primary border border-primary mt-2 px-3 py-2 rounded-pill">
            {profile.department}
          </span>
        </div>
        <div className="col-auto">
          <button className="btn btn-outline-primary rounded-pill px-4">Edit Profile</button>
        </div>
      </div>
      <hr className="text-muted" />
      <div className="row mt-4">
        <div className="col-md-6 mb-3">
          <label className="text-muted small fw-bold text-uppercase">Email</label>
          <div className="fs-5 fw-semibold">{profile.email}</div>
        </div>
        <div className="col-md-6 mb-3">
          <label className="text-muted small fw-bold text-uppercase">Phone</label>
          <div className="fs-5 fw-semibold">{profile.phone}</div>
        </div>
      </div>
    </div>
  );
};

const Publications = () => {
  const [pubs, setPubs] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    getPublications(1).then(res => setPubs(res.data));
  }, []);

  const onSubmit = (data) => {
    addPublication(data).then(() => {
      setPubs([...pubs, { id: Date.now(), ...data }]);
      setModalOpen(false);
      reset();
    });
  };

  return (
    <div className="glass-card p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold m-0 text-primary">Publications</h4>
        <button className="btn btn-primary rounded-pill px-4 d-flex align-items-center gap-2 shadow-sm" onClick={() => setModalOpen(true)}>
          <FaPlus /> Add New
        </button>
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Year</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pubs.map(p => (
              <tr key={p.id}>
                <td className="fw-semibold">{p.title}</td>
                <td><span className="badge bg-secondary rounded-pill">{p.type}</span></td>
                <td>{p.year}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-light text-primary me-2 rounded-circle"><FaEdit /></button>
                  <button className="btn btn-sm btn-light text-danger rounded-circle"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CustomModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Add Publication">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Title</label>
            <input {...register("title", { required: true })} className={`form-control bg-light ${errors.title ? 'is-invalid' : ''}`} />
            {errors.title && <div className="invalid-feedback">Title is required</div>}
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Type</label>
              <select {...register("type", { required: true })} className="form-select bg-light">
                <option value="Journal">Journal</option>
                <option value="Conference">Conference</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-semibold">Year</label>
              <input type="number" {...register("year", { required: true, min: 1900, max: new Date().getFullYear() })} className={`form-control bg-light ${errors.year ? 'is-invalid' : ''}`} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">DOI / ISBN</label>
            <input {...register("doi", { required: true })} className={`form-control bg-light ${errors.doi ? 'is-invalid' : ''}`} />
            {errors.doi && <div className="invalid-feedback">DOI/ISBN is required</div>}
          </div>
          <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold mt-2">Save Publication</button>
        </form>
      </CustomModal>
    </div>
  );
};

const Workshops = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const { register, handleSubmit } = useForm();

  return (
    <div className="glass-card p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold m-0 text-primary">Workshops & FDPs</h4>
        <button className="btn btn-primary rounded-pill px-4 d-flex align-items-center gap-2" onClick={() => setModalOpen(true)}>
          <FaPlus /> Add New
        </button>
      </div>
      <div className="text-center py-5 text-muted">
        No workshops added yet. Click 'Add New' to upload certificates.
      </div>

      <CustomModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Add Workshop">
        <form onSubmit={handleSubmit(() => setModalOpen(false))}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Workshop Name</label>
            <input {...register("name", { required: true })} className="form-control bg-light" />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Upload Certificate</label>
            <div className="border-dashed p-4 text-center rounded-3 bg-light cursor-pointer position-relative" style={{ border: '2px dashed #ccc' }}>
              <FaUpload size={30} className="text-secondary mb-2" />
              <p className="m-0 text-muted">Drag & drop or click to upload</p>
              <input type="file" className="position-absolute w-100 h-100 top-0 start-0 opacity-0" accept=".pdf,image/*" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold">Upload & Save</button>
        </form>
      </CustomModal>
    </div>
  );
};

const Leave = () => {
  const [leaves, setLeaves] = useState([]);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    getLeaveRequests().then(res => setLeaves(res.data));
  }, []);

  const onSubmit = (data) => {
    applyLeave(data).then(() => {
      setLeaves([...leaves, { id: Date.now(), ...data, status: 'Pending', dates: `${data.startDate} to ${data.endDate}` }]);
      reset();
    });
  };

  return (
    <div className="row">
      <div className="col-md-4">
        <div className="glass-card p-4">
          <h5 className="fw-bold text-primary mb-4">Apply for Leave</h5>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Leave Type</label>
              <select {...register("type")} className="form-select bg-light">
                <option value="Casual Leave">Casual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="On Duty">On Duty</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Start Date</label>
              <input type="date" {...register("startDate", { required: true })} className="form-control bg-light" />
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">End Date</label>
              <input type="date" {...register("endDate", { required: true })} className="form-control bg-light" />
            </div>
            <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold">Submit Request</button>
          </form>
        </div>
      </div>
      <div className="col-md-8">
        <div className="glass-card p-4 h-100">
          <h5 className="fw-bold text-primary mb-4">Leave Tracker</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Type</th>
                  <th>Dates</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map(l => (
                  <tr key={l.id}>
                    <td className="fw-semibold">{l.type}</td>
                    <td>{l.dates}</td>
                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${l.status === 'Pending' ? 'bg-warning text-dark' : 'bg-success'}`}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const Feedback = () => (
  <div className="glass-card p-4">
    <h4 className="fw-bold text-primary mb-4">Student Feedback</h4>
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-1">
        <span className="fw-semibold">Data Structures & Algorithms</span>
        <span className="fw-bold text-success">4.8 / 5.0</span>
      </div>
      <div className="progress" style={{ height: '10px' }}>
        <div className="progress-bar bg-success" role="progressbar" style={{ width: '96%' }} aria-valuenow="96" aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    </div>
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-1">
        <span className="fw-semibold">Operating Systems</span>
        <span className="fw-bold text-primary">4.2 / 5.0</span>
      </div>
      <div className="progress" style={{ height: '10px' }}>
        <div className="progress-bar bg-primary" role="progressbar" style={{ width: '84%' }} aria-valuenow="84" aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    </div>
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-1">
        <span className="fw-semibold">Computer Networks</span>
        <span className="fw-bold text-warning">3.8 / 5.0</span>
      </div>
      <div className="progress" style={{ height: '10px' }}>
        <div className="progress-bar bg-warning" role="progressbar" style={{ width: '76%' }} aria-valuenow="76" aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    </div>
  </div>
);

const Placeholder = ({ title }) => (
  <div className="glass-card p-5 text-center">
    <h3 className="fw-bold text-muted mb-3">{title} Module</h3>
    <p className="text-secondary">This section is under construction.</p>
  </div>
);

const FacultyDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex bg-light min-vh-100">
      <Sidebar isSidebarOpen={isSidebarOpen} />
      <div className="main-content flex-grow-1 w-100">
        <Navbar toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
        <div className="container-fluid py-4">
          <Routes>
            <Route path="/" element={<Profile />} />
            <Route path="publications" element={<Publications />} />
            <Route path="workshops" element={<Workshops />} />
            <Route path="leave" element={<Leave />} />
            <Route path="courses" element={<Placeholder title="Courses" />} />
            <Route path="patents" element={<Placeholder title="Patents" />} />
            <Route path="fdps" element={<Placeholder title="FDPs" />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="projects" element={<Placeholder title="Projects" />} />
            <Route path="responsibilities" element={<Placeholder title="Responsibilities" />} />
            <Route path="*" element={<Navigate to="" />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
