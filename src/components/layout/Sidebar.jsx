import React, { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import useStore from "../../store/useStore";
import { clsx } from "clsx";

const Sidebar = () => {
  const { user, isSidebarOpen, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (sectionName) => {
    setExpandedSection(expandedSection === sectionName ? null : sectionName);
  };

  const studentMenus = [
    { name: "Dashboard", icon: "dashboard", path: "/student/dashboard" },
    {
      name: "Academics",
      icon: "school",
      path: "/student/academics",
      sub: [
        { name: "Time Table", path: "/student/academics/timetable" },
        { name: "My Courses", path: "/student/academics/courses" },
        { name: "Assesments", path: "/student/academics/assessments" },
        { name: "Exams", path: "/student/academics/exams" },
        { name: "Grades", path: "/student/academics/grades" },
      ],
    },
    {
      name: "Payments",
      icon: "payments",
      path: "/student/payments",
      sub: [
        { name: "Semester Fees", path: "/student/payments/fees" },
        { name: "Wallet", path: "/student/payments/wallet" },
        { name: "Intimations", path: "/student/payments/intimations" },
        { name: "Receipts", path: "/student/payments/receipts" },
      ],
    },
    {
      name: "Services",
      icon: "home_repair_service",
      path: "/student/services",
      sub: [
        { name: "Outings", path: "/student/services/outings" },
        { name: "Hostel", path: "/student/services/hostel" },
        { name: "Canteen", path: "/student/services/canteen" },
        { name: "Clubs", path: "/student/services/clubs" },
        { name: "e-Desk", path: "/student/services/edesk" },
      ],
    },
  ];

  const facultyMenus = [
    { name: "Dashboard", icon: "dashboard", path: "/faculty/dashboard" },
    {
      name: "Classroom",
      icon: "school",
      path: "/faculty/classroom",
      sub: [
        { name: "Attendance", path: "/faculty/classroom/attendance" },
        { name: "Schedule", path: "/faculty/classroom/schedule" },
        { name: "Materials", path: "/faculty/classroom/materials" },
        { name: "Assesments", path: "/faculty/classroom/assessments" },
        { name: "Grading", path: "/faculty/classroom/grading" },
      ],
    },
    { 
      name: "Profession", 
      icon: "work_outline", 
      path: "/faculty/profession", 
      sub: [
        { name: "Career", path: "/faculty/profession/career" },
        { name: "Research", path: "/faculty/profession/research" },
        { name: "Publications", path: "/faculty/profession/publications" },
        { name: "Workshops", path: "/faculty/profession/workshops" },
        { name: "Grants", path: "/faculty/profession/grants" },
      ] 
    },
    {
      name: "Administrative",
      icon: "admin_panel_settings",
      path: "/faculty/admin",
      sub: [
        { name: "Leaves", path: "/faculty/admin/leaves" },
        { name: "Payroll", path: "/faculty/admin/payroll" },
        { name: "Clubs", path: "/faculty/admin/clubs" },
        { name: "Mentees", path: "/faculty/admin/mentees" },
      ],
    },
  ];

  const menus = user.role === "faculty" ? facultyMenus : studentMenus;

  return (
    <aside
      className={clsx(
        "fixed top-0 left-0 z-40 h-screen transition-transform bg-white border-r border-slate-200 w-64 shadow-2xl shadow-slate-100",
        !isSidebarOpen && "-translate-x-full"
      )}
    >
      <div className="h-full px-8 py-10 flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Logo Section */}
          <div className="mb-14">
            <h1 className="text-brand-maroon font-display text-[22px] font-bold tracking-tight leading-none uppercase">
              P.A.I.N. UNIVERSITY
            </h1>
            <p className="text-[10px] text-brand-navy font-sans font-medium uppercase mt-2 tracking-[0.1em] opacity-60">
              Progressive Academy for Innovation
            </p>
          </div>

          <div className="mb-8 border-t border-slate-100 pt-8">
            <p className="text-brand-navy font-sans font-bold text-[11px] opacity-80 uppercase tracking-widest">
              {user.role === "faculty" ? "Faculty Portal — Academic Hub" : "Student Portal — Institutional Access"}
            </p>
          </div>

          <ul className="space-y-4">
            {menus.map((item) => (
              <li key={item.name}>
                {item.sub && item.sub.length > 0 ? (
                  <div>
                    <button
                      onClick={() => toggleSection(item.name)}
                      className={clsx(
                        "flex items-center w-full p-2 text-left rounded-sm group transition-all duration-200 cursor-pointer",
                        location.pathname.startsWith(item.path) || expandedSection === item.name
                          ? "bg-slate-50 text-brand-maroon"
                          : "text-slate-600 hover:bg-slate-50 hover:text-brand-maroon"
                      )}
                    >
                      <span className="material-symbols-outlined mr-4 text-[22px]">
                        {item.icon}
                      </span>
                      <span className="flex-1 font-sans text-[15px] font-medium tracking-tight">
                        {item.name}
                      </span>
                      <span
                        className={clsx(
                          "material-symbols-outlined text-[18px] opacity-40 transition-transform duration-300",
                          expandedSection === item.name && "rotate-180"
                        )}
                      >
                        expand_more
                      </span>
                    </button>

                    {expandedSection === item.name && (
                      <ul className="pl-12 mt-2 space-y-2 animate-in slide-in-from-top-2 duration-300">
                        {item.sub.map((sub) => (
                          <li key={sub.name}>
                            <NavLink
                              to={sub.path}
                              className={({ isActive }) =>
                                clsx(
                                  "text-[14px] font-sans transition duration-75 block py-1",
                                  isActive
                                    ? "text-brand-maroon font-bold"
                                    : "text-slate-500 hover:text-brand-maroon"
                                )
                              }
                            >
                              {sub.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      clsx(
                        "flex items-center p-2 rounded-sm group transition-all duration-200",
                        isActive
                          ? "bg-slate-50 text-brand-maroon font-semibold shadow-sm shadow-slate-100"
                          : "text-slate-600 hover:bg-slate-50 hover:text-brand-maroon"
                      )
                    }
                  >
                    <span className="material-symbols-outlined mr-4 text-[22px]">
                      {item.icon}
                    </span>
                    <span className="flex-1 font-sans text-[15px] font-medium tracking-tight">
                      {item.name}
                    </span>
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ul className="space-y-4 mb-10 pt-10 border-t border-slate-50">
            <li>
              <NavLink
                to={`/${user.role}/profile`}
                className={({isActive}) => clsx(
                  "flex items-center p-2 rounded-sm transition-all duration-200 font-sans text-[15px]",
                  isActive ? "bg-slate-50 text-brand-maroon font-bold" : "text-slate-600 hover:bg-slate-50 hover:text-brand-maroon"
                )}
              >
                <span className="material-symbols-outlined mr-4 text-[22px]">
                  account_circle
                </span>
                <span>My Profile</span>
              </NavLink>
            </li>
            <li>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="cursor-pointer flex items-center p-2 text-brand-maroon rounded-sm hover:bg-rose-50 w-full text-left font-sans text-[15px] italic font-medium"
              >
                <span className="material-symbols-outlined mr-4 text-[22px]">
                  logout
                </span>
                <span>Abandon Session</span>
              </button>
            </li>
          </ul>

          <div className="text-[10px] text-slate-300 font-sans border-t border-slate-100 pt-8 pb-4">
            <p className="uppercase font-bold tracking-widest mb-1">
              P.A.I.N. UNIVERSITY
            </p>
            <p>© 2026 Progressive Academy — Institutional Internal Portal</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
