import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaUsers, FaCalendarCheck, FaChartBar, 
  FaUserTie, FaBook, FaChalkboardTeacher, 
  FaLaptopCode, FaLightbulb, FaAward, 
  FaCommentDots, FaProjectDiagram, FaTasks 
} from 'react-icons/fa';

const Sidebar = ({ isSidebarOpen }) => {
  const { user } = useAuth();

  const adminLinks = [
    { path: '/admin-dashboard', icon: <FaUsers />, label: 'Faculty Management' },
    { path: '/admin-dashboard/leaves', icon: <FaCalendarCheck />, label: 'Leave Approvals' },
    { path: '/admin-dashboard/reports', icon: <FaChartBar />, label: 'Reports' },
  ];

  const facultyLinks = [
    { path: '/faculty-dashboard', icon: <FaUserTie />, label: 'Profile' },
    { path: '/faculty-dashboard/publications', icon: <FaBook />, label: 'Publications' },
    { path: '/faculty-dashboard/courses', icon: <FaChalkboardTeacher />, label: 'Courses' },
    { path: '/faculty-dashboard/workshops', icon: <FaLaptopCode />, label: 'Workshops' },
    { path: '/faculty-dashboard/patents', icon: <FaLightbulb />, label: 'Patents' },
    { path: '/faculty-dashboard/fdps', icon: <FaAward />, label: 'FDPs' },
    { path: '/faculty-dashboard/feedback', icon: <FaCommentDots />, label: 'Feedback' },
    { path: '/faculty-dashboard/leave', icon: <FaCalendarCheck />, label: 'Leave' },
    { path: '/faculty-dashboard/projects', icon: <FaProjectDiagram />, label: 'Projects' },
    { path: '/faculty-dashboard/responsibilities', icon: <FaTasks />, label: 'Responsibilities' },
  ];

  const links = user?.role === 'admin' ? adminLinks : facultyLinks;

  return (
    <div className={`sidebar ${isSidebarOpen ? 'active' : ''} d-flex flex-column pt-3`}>
      <div className="text-center mb-4 mt-2">
        <h4 className="fw-bold gradient-text m-0">Faculty System</h4>
      </div>
      <div className="flex-grow-1 overflow-auto">
        <ul className="nav flex-column gap-1 px-3">
          {links.map((link, idx) => (
            <li className="nav-item" key={idx}>
              <NavLink 
                to={link.path} 
                end={link.path === '/admin-dashboard' || link.path === '/faculty-dashboard'}
                className={({ isActive }) => `nav-link text-white rounded p-3 d-flex align-items-center gap-3 ${isActive ? 'gradient-bg-primary shadow-sm fw-bold' : ''}`}
                style={{ opacity: 0.9, transition: 'all 0.2s' }}
              >
                <span className="fs-5">{link.icon}</span>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-3 text-center text-white-50 small mt-auto border-top border-secondary">
        &copy; 2026 FPMS
      </div>
    </div>
  );
};

export default Sidebar;
