import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useStore from "../../store/useStore";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, activeRole } = useStore();

  const [credentials, setCredentials] = useState({ id: "", password: "" });
  const [keepSession, setKeepSession] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 400)); // simulate network

    const role = activeRole || "student";
    const ok = login(role, credentials.id, credentials.password);

    setLoading(false);

    if (ok) {
      if (role === "faculty") navigate("/faculty/dashboard");
      else if (role === "student") navigate("/student/dashboard");
      else navigate("/");
    } else {
      setError("Invalid credentials. Please check your ID and password.");
    }
  };

  return (
    <div className="min-h-screen bg-bg-secondary flex flex-col font-sans">
      {/* ── Top Header ── */}
      <div className="flex justify-between items-start px-20 pt-12 pb-6">
        <div className="flex flex-col">
          <p className="text-brand-gold font-sans text-[14px] uppercase leading-[0.5] tracking-[0.2em] mb-2">
            Institutional Gateway
          </p>
          <h1 className="text-brand-navy font-display text-[40px] leading-none font-normal">
            University Access
          </h1>
        </div>
        <div className="text-right mt-1">
          <h2 className="text-brand-maroon font-display text-[22px] font-bold tracking-tight leading-none uppercase">
            P.A.I.N. UNIVERSITY
          </h2>
          <p className="text-[9px] text-slate-400 mt-1 tracking-widest italic font-sans">
            Progressive Academy for Innovation
          </p>
        </div>
      </div>

      {/* ── Login Card ── */}
      <div className="flex-1 flex items-start justify-center pt-6 pb-10 px-20">
        <div
          className="bg-white w-full max-w-[960px] relative rounded-sm"
          style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.07)" }}
        >
          {/* Back link */}
          <Link
            to="/"
            className="absolute top-8 right-10 flex items-center gap-1 text-slate-400 text-[14px] font-sans italic hover:text-brand-maroon transition-colors"
          >
            <span className="material-symbols-outlined icon-sm">
              arrow_back
            </span>
            Back
          </Link>

          <form onSubmit={handleLogin} className="px-16 pt-16 pb-12">
            {/* Field: ID */}
            <div className="mb-10">
              <label className="block text-[14px] font-sans text-brand-navy uppercase tracking-[0.12em] mb-4">
                Institutional Id / College Email
              </label>
              <input
                type="text"
                placeholder="Eg. 2024BCE8001"
                required
                value={credentials.id}
                onChange={(e) => {
                  setCredentials({ ...credentials, id: e.target.value });
                  setError("");
                }}
                className="w-full bg-transparent border-0 border-b border-brand-gold/40 py-2 text-slate-600 text-[14px] placeholder:text-slate-300 focus:outline-none focus:border-brand-gold transition-colors"
              />
            </div>

            {/* Field: Password */}
            <div className="mb-12 relative">
              <label className="block text-[14px] font-sans text-brand-navy uppercase tracking-[0.12em] mb-4">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={credentials.password}
                onChange={(e) => {
                  setCredentials({ ...credentials, password: e.target.value });
                  setError("");
                }}
                className="w-full bg-transparent border-0 border-b border-brand-gold/40 py-2 pr-10 text-slate-600 text-[14px] focus:outline-none focus:border-brand-gold transition-colors"
              />
              <button
                type="button"
                className="absolute right-0 bottom-2 text-slate-400 hover:text-brand-navy transition-colors focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showPassword ? "visibility_off" : "visibility"}
                </span>
              </button>
            </div>

            {/* Error message */}
            {error && (
              <p className="text-brand-maroon text-[15px] font-sans mb-6 -mt-6">
                {error}
              </p>
            )}

            {/* Row: checkbox + button */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                <input
                  type="checkbox"
                  checked={keepSession}
                  onChange={(e) => setKeepSession(e.target.checked)}
                  className="w-3.5 h-3.5 border border-brand-maroon/40 rounded-none text-brand-maroon focus:ring-0"
                />
                <span className="text-[12px] font-medium text-brand-maroon uppercase tracking-[0.18em] opacity-75 group-hover:opacity-100 transition-opacity">
                  Keep Session Active
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer bg-brand-navy hover:bg-brand-navy/90 disabled:opacity-60 text-white font-display italic text-[15px] px-20 py-2 rounded-sm transition-colors"
              >
                {loading ? "Authenticating…" : "Authenticate"}
              </button>
            </div>
          </form>

          {/* ── Disclaimer ── */}
          <div className="px-16 pb-14 text-center">
            <p className="text-brand-gray text-[14px] font-sans leading-relaxed max-w-3xl mx-auto">
              Unauthorized Access Attempts to the P.A.I.N. University Core
              System is monitored and recorded by Institutional Security. By
              proceeding you adhere to the digital governance code.
            </p>
            <p className="text-brand-gray text-[14px] font-sans mt-5">
              In case of unsuccessful access attempts, please contact the{" "}
              <a
                href="#"
                className="text-brand-gold font-medium hover:underline"
              >
                Help Desk
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="absolute bottom-0 w-full border-t border-gray-300 px-20 py-5 mb-0 flex justify-between items-center bg-bg-secondary">
        <span className="text-[14px] text-slate-400 font-display uppercase tracking-[0.2em]">
          P.A.I.N. UNIVERSITY
        </span>
        <span className="text-[12px] text-slate-400 font-sans uppercase tracking-[0.2em]">
          &copy; 2026 &nbsp; Progressive Academy for Innovation
        </span>
      </footer>
    </div>
  );
};

export default LoginPage;
