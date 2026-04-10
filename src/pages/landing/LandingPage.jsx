import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Loading from "../../components/ui/Loading";
import useStore from "../../store/useStore";
import { SITE_UPDATES } from "../../mock/mockData";

const LandingPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { setRole } = useStore();
  const shouldShowInitialLoader =
    pathname === "/" && !sessionStorage.getItem("visitedLanding");

  const [showLoader, setShowLoader] = useState(shouldShowInitialLoader);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!showLoader) return;

    const totalTime = 4500;

    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, totalTime - 800);

    const endTimer = setTimeout(() => {
      sessionStorage.setItem("visitedLanding", "true");
      setShowLoader(false);
    }, totalTime);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [showLoader]);

  const roles = [
    {
      id: "student",
      title: "Students",
      icon: "auto_stories",
      desc: "Access academic records, courses, assessments, and campus services.",
    },
    {
      id: "faculty",
      title: "Employee",
      icon: "contacts",
      desc: "Manage teaching, administration, attendance, and academic operations.",
    },
    {
      id: "parent",
      title: "Parents",
      icon: "family_star",
      desc: "Monitor student progress, attendance, and official communications.",
    },
    {
      id: "alumni",
      title: "Alumni",
      icon: "history_edu",
      desc: "Stay connected with the university, events, and career opportunities.",
    },
  ];

  const handleAuthenticate = (roleId) => {
    setRole(roleId);
    navigate("/login");
  };

  return (
    <div className="relative">
      {/* Loader */}
      {showLoader && <Loading fullScreen fadeOut={fadeOut} />}

      {/* Page Content */}
      <div
        className={`transition-all duration-1000 ${
          showLoader ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
        }`}
      >
        <div className="bg-bg-primary min-h-screen flex flex-col font-sans">
          {/* Header */}
          <header className="bg-brand-navy text-white px-10 py-5 flex justify-between items-center z-50">
            <div className="flex flex-col">
              <h1 className="font-display text-[25px] font-bold leading-none">
                P.A.I.N. UNIVERSITY
              </h1>
              <p className="text-[9px]  font-sans uppercase tracking-[0.2em] mt-1 mb-1 text-sky-200 opacity-90">
                Progressive Academy for Innovation
              </p>
            </div>
            <div className="flex items-center">
              {/* Placeholder for the university crest */}
              <span className="absolute w-18 h-18 right-5 top-2">
                <img src="/src/assets/Logo.svg" alt="LOGO" />
              </span>
            </div>
          </header>

          {/* Hero Section */}
          <section className="relative h-[700px] flex px-20 pt-16 overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src="/src/assets/university.png"
                className="w-full h-full object-cover filter brightness-[0.70] contrast-80 sepia-[0.1]"
                alt="University Campus"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 h-100 bg-gradient-to-t from-bg-primary to-transparent" />
            </div>

            <div className="relative z-20 w-full flex justify-between items-start pt-10">
              <div className="max-w-[800px]">
                <p className="text-brand-maroon font-sans text-[18px] mb-2 opacity-90 uppercase tracking-widest pl-2">
                  Institutional Portal
                </p>
                <h2 className="text-[80px] font-display leading-[1] text-brand-navy font-medium tracking-[-1px]">
                  Empowering the <br />
                  <span className="italic font-bold font-display">
                    Next Century
                  </span>{" "}
                  of <br />
                  Scholars.
                </h2>
              </div>

              <div className="max-w-[360px] mt-48 relative flex justify-end mt-[350px] z-5">
                <div className="absolute -right-5 top-0 bottom-0 w-[7px] bg-brand-maroon" />
                <p className="text-[15px] leading-[1.4] italic font-sans font-light text-brand-navy/90 text-right pr-4">
                  "Excellence is not an act, but a habit. At P.A.I.N.
                  University, we cultivate an environment where excellence is
                  expected."
                </p>
              </div>
            </div>
          </section>

          {/* Role-based Entry Cards */}
          <section className="px-20 -mt-24 relative z-30 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => (
              <div
                key={role.id}
                onClick={() => handleAuthenticate(role.id)}
                className="cursor-pointer bg-white p-10 shadow-sm border border-bg-secondary rounded-[5px] flex flex-col min-h-[400px] hover:-translate-y-1 transition-transform duration-500 group"
              >
                <span className="material-symbols-outlined text-brand-gold icon-lg mb-10 block font-light">
                  {role.icon}
                </span>
                <h3 className="text-brand-navy font-serif text-[32px] font-bold mb-6 leading-none">
                  {role.title}
                </h3>
                <p className="text-slate-500 text-[16px] leading-relaxed mb-12 flex-1 font-sans font-light pr-4">
                  {role.desc}
                </p>

                <button
                  onClick={() => handleAuthenticate(role.id)}
                  className="cursor-pointer flex items-center text-brand-maroon font-medium text-[14px] tracking-[0.2em] uppercase hover:opacity-70 transition-opacity "
                >
                  Authenticate
                  <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1 decoration-1 text-[16px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            ))}
          </section>

          {/* Institutional Updates */}
          <section className="px-20 py-32 bg-bg-secondary/50">
            <div className="flex justify-between items-end mb-16 relative">
              <h2 className="text-brand-maroon font-serif text-[36px] leading-none z-10 w-[400px] pr-6">
                Institutional Updates
              </h2>
              <div className="absolute left-[380px] right-[100px] bottom-[14px] h-[1px] bg-brand-gold/30 z-0"></div>
              <button className="text-brand-gold text-[20px] font-display flex items-center hover:opacity-80 transition-opacity z-10 bg-bg-primary pl-4">
                view all
                <span className="ml-1 font-display text-[20px]">{">>"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SITE_UPDATES.map((update) => (
                <div
                  key={update.id}
                  className="bg-white p-10 border border-bg-secondary shadow-sm hover:shadow-md transition-shadow h-[240px]"
                >
                  <p className="text-[13px] font-sans text-brand-gold uppercase tracking-[0.2em] mb-4">
                    {update.type} • {update.date}
                  </p>
                  <h4 className="text-brand-navy font-serif text-[22px] font-medium mb-6 leading-tight h-[60px] overflow-hidden pr-4">
                    {update.title}
                  </h4>
                  <p className="text-slate-500 text-[13px] leading-relaxed line-clamp-2 pr-2 font-light">
                    {update.excerpt}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-auto bg-slate-50/50 px-16 py-7 border-t border-gray-300">
            <div className="flex justify-between items-center text-[12px] text-slate-400 font-display uppercase tracking-[0.25em]">
              <div className="text-[16px]">P.A.I.N. UNIVERSITY</div>
              <div className="font-sans ">
                © 2026 Progressive Academy for Innovation
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
