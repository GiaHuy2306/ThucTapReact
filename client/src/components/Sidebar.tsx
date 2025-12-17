// src/components/Sidebar.tsx
import "/src/views/css/Sidebar.css";
import { NavLink } from "react-router-dom";

import LogoImg from "../img/Logo.png";

// icon menu
import overviewIcon from "../img/status-up.png";
import scoresIcon from "../img/graph.png";
import attendanceIcon from "../img/calendar-tick.png";
import submissionIcon from "../img/note.png";
import logoutIcon from "../img/logout.png";

// icon thông tin cá nhân
import dobIcon from "../img/calendar-2.png";
import emailIcon from "../img/sms.png";
import phoneIcon from "../img/call.png";

type MenuItem = {
  to: string;
  label: string;
  icon: string;
};

function Sidebar() {
  const menuItems: MenuItem[] = [
    { to: "/overview", label: "Tổng quan", icon: overviewIcon },
    { to: "/scores", label: "Xem điểm", icon: scoresIcon },
    { to: "/attendance", label: "Điểm danh", icon: attendanceIcon },
    { to: "/submission", label: "Nộp bài", icon: submissionIcon },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <img src={LogoImg} alt="RKEI Edu" className="logo-img" />
      </div>

      {/* MENU */}
      <nav className="menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `menu-item ${isActive ? "active" : ""}`}
          >
            <img src={item.icon} alt="" className="menu-icon-img" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <hr className="sidebar-divider" />

      {/* PROFILE */}
      <div className="profile-card">
        <div className="avatar">
          <img src="https://i.pravatar.cc/100?img=5" alt="avatar" />
        </div>

        <div className="profile-info">
          <h3>Nguyễn Ánh Viên</h3>
          <span className="student-code">PTIT242</span>
          <br />
          <br />

          <div className="profile-fields">
            <div className="profile-field">
              <img src={dobIcon} alt="" className="field-icon-img" />
              <span className="field-label">Ngày sinh:</span>
              <span>15/03/2006</span>
            </div>

            <div className="profile-field">
              <img src={emailIcon} alt="" className="field-icon-img" />
              <span className="field-label">Email:</span>
              <span>vien@gmail.com</span>
            </div>

            <div className="profile-field">
              <img src={phoneIcon} alt="" className="field-icon-img" />
              <span className="field-label">Số điện thoại:</span>
              <span>0981 965 304</span>
            </div>
          </div>
        </div>
      </div>

      {/* LOGOUT */}
      <button className="logout-btn" type="button">
        <img src={logoutIcon} alt="" className="menu-icon-img" />
        <span>Log Out</span>
      </button>
    </aside>
  );
}

export default Sidebar;
