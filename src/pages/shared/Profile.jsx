import React, { useMemo, useState } from "react";
import useStore from "../../store/useStore";
import {
  STUDENTS,
  FACULTY,
  STUDENT_REGISTERED_COURSES,
  FINANCIAL_RECORDS,
} from "../../mock/mockData";
import ActionOverlay from "../../components/ui/ActionOverlay";

const Profile = () => {
  const { user } = useStore();
  const [activeModal, setActiveModal] = useState(null);

  const profile = useMemo(() => {
    if (user.role === "student") {
      return STUDENTS.find((student) => student.id === user.id) || STUDENTS[0];
    }
    return FACULTY;
  }, [user.id, user.role]);

  const roleLabel = profile.role === "student" ? "Student" : "Faculty";
  const deptLabel = profile.dept || profile.department;

  const profileStats = useMemo(() => {
    if (profile.role === "student") {
      const avgAttendance = Math.round(
        STUDENT_REGISTERED_COURSES.reduce(
          (sum, item) => sum + (item.attendance || 0),
          0,
        ) / Math.max(STUDENT_REGISTERED_COURSES.length, 1),
      );

      return [
        { label: "Current CGPA", value: `${profile.gpa}/10` },
        { label: "Semester", value: `Sem ${profile.semester}` },
        { label: "Avg Attendance", value: `${avgAttendance}%` },
        {
          label: "Wallet Balance",
          value: `INR ${FINANCIAL_RECORDS.balance.toLocaleString()}`,
        },
      ];
    }

    return [
      { label: "Designation", value: profile.designation },
      { label: "Department", value: deptLabel },
      { label: "Attendance", value: profile.attendance || "100%" },
      { label: "Specialisation", value: profile.specialisation },
    ];
  }, [profile, deptLabel]);

  const syncTime = new Date().toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-10 pb-20">
        <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-6 md:p-8">
          <div className="flex items-start justify-between gap-5 flex-wrap">
            <div className="flex items-center gap-5">
              <div className="w-32 h-35 rounded-sm bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center">
                {profile.img ? (
                  <img
                    src={profile.img}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="material-symbols-outlined text-slate-300 text-[48px]">
                    account_circle
                  </span>
                )}
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-1">
                  Institutional Profile
                </p>
                <h1 className="text-brand-navy font-serif text-[32px] font-semibold leading-tight">
                  {profile.name}
                </h1>
                <p className="text-slate-400 text-[13px] font-sans mt-1">
                  {profile.id} | {deptLabel} | {roleLabel}
                </p>
                <p className="text-slate-300 text-[11px] font-sans uppercase tracking-widest mt-2">
                  Last synchronized: {syncTime}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setActiveModal("update")}
                className="cursor-pointer bg-brand-maroon text-white px-5 py-2 text-[11px] font-bold uppercase tracking-widest rounded-sm"
              >
                Request Update
              </button>
              <button
                onClick={() => setActiveModal("password")}
                className="cursor-pointer bg-white border border-slate-200 text-brand-navy px-5 py-2 text-[11px] font-bold uppercase tracking-widest rounded-sm hover:bg-slate-50"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {profileStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-slate-100 rounded-sm p-5"
            >
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-2">
                {stat.label}
              </p>
              <p className="text-brand-navy font-serif text-[22px] font-semibold leading-tight">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <Section title="Personal Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <DetailItem
                  label="Date of Birth"
                  value={profile.dob}
                  icon="cake"
                />
                <DetailItem label="Gender" value={profile.gender} icon="wc" />
                <DetailItem
                  label="Blood Group"
                  value={profile.bloodGroup || "Not Recorded"}
                  icon="bloodtype"
                />
                <DetailItem
                  label="Nationality"
                  value="Indian"
                  icon="language"
                />
                {profile.role === "student" ? (
                  <>
                    <DetailItem
                      label="Father's Name"
                      value={profile.fatherName}
                      icon="person_4"
                    />
                    <DetailItem
                      label="Mother's Name"
                      value={profile.motherName}
                      icon="person_3"
                    />
                  </>
                ) : null}
              </div>
            </Section>

            <Section title="Contact Information">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <DetailItem
                  label="University Email"
                  value={profile.email}
                  icon="mail"
                />
                <DetailItem
                  label="Personal Email"
                  value={profile.personalEmail || profile.email}
                  icon="alternate_email"
                />
                <DetailItem
                  label="Registered Mobile"
                  value={profile.phone}
                  icon="smartphone"
                />
                <DetailItem
                  label="Emergency Contact"
                  value={profile.phone}
                  icon="call"
                />
              </div>
            </Section>

            <Section title="Address">
              <p className="text-brand-navy font-serif text-[16px] italic leading-relaxed">
                {profile.address ||
                  "Institutional resident quarters, P.A.I.N. University campus."}
              </p>
            </Section>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
            <Section title="Institutional Role">
              <div className="space-y-4">
                <DetailRow label="Status" value="Active Member" />
                <DetailRow label="Department" value={deptLabel} />
                {profile.role === "student" ? (
                  <>
                    <DetailRow label="Program" value={profile.program} />
                    <DetailRow label="Batch" value={`${profile.batch}`} />
                  </>
                ) : (
                  <DetailRow label="Designation" value={profile.designation} />
                )}
              </div>
            </Section>

            <div className="bg-brand-navy text-white border border-brand-navy rounded-sm p-6">
              <p className="text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-2">
                Digital ID Verification
              </p>
              <div className="bg-white/10 rounded-sm p-6 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[64px] text-brand-gold">
                  qr_code_2
                </span>
              </div>
              <p className="text-[12px] text-slate-200 leading-relaxed">
                Your institutional identity record is verified and active for
                campus services.
              </p>
            </div>
          </div>
        </div>
      </div>

      {activeModal === "update" ? (
        <ActionOverlay
          title="Request Profile Data Update"
          subtitle="Submit a correction request to Registrar Office"
          onClose={() => setActiveModal(null)}
        >
          <div className="space-y-4">
            <textarea
              rows={5}
              placeholder="Describe what profile detail should be updated"
              className="w-full border border-slate-200 p-3 text-sm"
            />
            <button
              onClick={() => setActiveModal(null)}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Submit Request
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {activeModal === "password" ? (
        <ActionOverlay
          title="Change Password"
          subtitle="Use a strong password with at least 8 characters"
          onClose={() => setActiveModal(null)}
        >
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Current password"
              className="w-full border border-slate-200 p-3 text-sm"
            />
            <input
              type="password"
              placeholder="New password"
              className="w-full border border-slate-200 p-3 text-sm"
            />
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full border border-slate-200 p-3 text-sm"
            />
            <button
              onClick={() => setActiveModal(null)}
              className="cursor-pointer w-full bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Update Password
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const Section = ({ title, children }) => (
  <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-6">
    <h3 className="text-brand-maroon font-serif text-[20px] font-semibold mb-5 pb-3 border-b border-slate-50">
      {title}
    </h3>
    {children}
  </div>
);

const DetailItem = ({ icon, label, value }) => (
  <div>
    <div className="flex items-center gap-2 mb-1.5">
      {/* <span className="material-symbols-outlined text-slate-300 text-[15px]">
        {icon}
      </span> */}
      <p className="text-slate-400 font-sans text-[10px] font-bold uppercase tracking-widest">
        {label}
      </p>
    </div>
    <p className="text-brand-navy font-display font-semibold text-[15px] leading-snug">
      {value || "N/A"}
    </p>
  </div>
);

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-start gap-3 border-b border-white/10 last:border-b-0 pb-2 last:pb-0">
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">
      {label}
    </p>
    <p className="text-brand-navy font-serif text-[16px] font-semibold text-right">
      {value || "N/A"}
    </p>
  </div>
);

export default Profile;
