import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PortalLayout from "../components/layout/PortalLayout";
import useStore from "../store/useStore";

// Pages (NORMAL IMPORTS — no lazy)
import LandingPage from "../pages/landing/LandingPage";
import LoginPage from "../pages/landing/LoginPage";

// Shared
import Profile from "../pages/shared/Profile";
import GenericFeature from "../pages/shared/GenericFeature";

// Dashboards
import StudentDashboard from "../pages/student/dashboard/Dashboard";
import FacultyDashboard from "../pages/faculty/dashboard/Dashboard";

// Student - Academics
import TimeTable from "../pages/student/academics/TimeTable";
import MyCourses from "../pages/student/academics/MyCourses";
import Assessments from "../pages/student/academics/Assessments";
import Exams from "../pages/student/academics/Exams";
import Grades from "../pages/student/academics/Grades";

// Student - Payments
import Fees from "../pages/student/payments/Fees";
import Wallet from "../pages/student/payments/Wallet";
import Intimations from "../pages/student/payments/Intimations";
import Receipts from "../pages/student/payments/Receipts";

// Student - Services
import Outings from "../pages/student/services/Outings";
import Clubs from "../pages/student/services/Clubs";
import Hostel from "../pages/student/services/Hostel";
import Canteen from "../pages/student/services/Canteen";
import EDesk from "../pages/student/services/eDesk";

// Faculty
import FacultyAttendance from "../pages/faculty/classroom/Attendance";
import FacultySchedule from "../pages/faculty/classroom/Schedule";
import FacultyMaterials from "../pages/faculty/classroom/Materials";
import FacultyAssessments from "../pages/faculty/classroom/Assessments";
import FacultyGrading from "../pages/faculty/classroom/Grading";
import FacultyResearch from "../pages/faculty/profession/Research";
import FacultyPayroll from "../pages/faculty/admin/Payroll";
import FacultyMentees from "../pages/faculty/admin/Mentees";

// Mock Data
const MOCK_DATA = {
  schedule: [
    {
      title: "C1 Slot - Database Systems",
      desc: "CB-411 • 09:00 AM",
      tag: "Lecture",
    },
    {
      title: "L31 Slot - DBMS Lab",
      desc: "DB Lab 2 • 10:00 AM",
      tag: "Lab",
    },
  ],
  assessments: [
    {
      title: "CAT 2 Evaluation",
      desc: "Answer Sheets moderation pending",
      tag: "Exam",
    },
    {
      title: "Term Paper Submission",
      desc: "Digital copies uploaded by students",
      tag: "Assignment",
    },
  ],
  career: [
    {
      title: "Annual Performance Appraisal",
      desc: "Submitted for Review (2024 Cycle)",
      tag: "HR",
    },
    {
      title: "Tenure Track Evaluation",
      desc: "Scheduled for Fall 2026",
      tag: "Career",
    },
  ],
  pubs: [
    {
      title: "AI in Pedagogy",
      desc: "Published in IEEE Transactions",
      tag: "Journal",
    },
    {
      title: "Data Mining Algorithms",
      desc: "Springer Proceedings 2023",
      tag: "Conference",
    },
  ],
  workshops: [
    {
      title: "EdTech Innovations 2024",
      desc: "Attended • 3 Days FDP",
      tag: "FDP",
    },
    {
      title: "Quantum Computing Seminar",
      desc: "Guest Speaker • National Level",
      tag: "Seminar",
    },
  ],
  grants: [
    {
      title: "DST SERB Core Research",
      desc: "Approved • ₹25.0L",
      tag: "Govt",
    },
    {
      title: "Institutional Seed Money",
      desc: "Deployed • ₹2.5L",
      tag: "Internal",
    },
  ],
  leaves: [
    {
      title: "Casual Leave",
      desc: "Approved • 2 Days (April 10-11)",
      tag: "CL",
    },
    {
      title: "Academic Leave",
      desc: "Pending • 5 Days (May 1-5)",
      tag: "AL",
    },
  ],
  clubs: [
    {
      title: "AI Research Group",
      desc: "Faculty Advisor • 120 Members",
      tag: "Technical",
    },
    {
      title: "Hackathon Committee",
      desc: "Core Organizing Board",
      tag: "Event",
    },
  ],
};

const AppRouter = () => {
  const { user } = useStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            user.isLoggedIn && user.role === "student" ? (
              <PortalLayout />
            ) : (
              <Navigate to="/login" />
            )
          }
        >
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="academics/timetable" element={<TimeTable />} />
          <Route path="academics/courses" element={<MyCourses />} />
          <Route path="academics/assessments" element={<Assessments />} />
          <Route path="academics/exams" element={<Exams />} />
          <Route path="academics/grades" element={<Grades />} />

          <Route path="payments/fees" element={<Fees />} />
          <Route path="payments/wallet" element={<Wallet />} />
          <Route path="payments/intimations" element={<Intimations />} />
          <Route path="payments/receipts" element={<Receipts />} />

          <Route path="services/outings" element={<Outings />} />
          <Route path="services/hostel" element={<Hostel />} />
          <Route path="services/canteen" element={<Canteen />} />
          <Route path="services/clubs" element={<Clubs />} />
          <Route path="services/edesk" element={<EDesk />} />

          <Route path="profile" element={<Profile />} />

          <Route path="*" element={<Navigate to="dashboard" />} />
        </Route>

        {/* Faculty Routes */}
        <Route
          path="/faculty"
          element={
            user.isLoggedIn && user.role === "faculty" ? (
              <PortalLayout />
            ) : (
              <Navigate to="/login" />
            )
          }
        >
          <Route path="dashboard" element={<FacultyDashboard />} />
          <Route path="classroom/attendance" element={<FacultyAttendance />} />
          <Route path="classroom/schedule" element={<FacultySchedule />} />
          <Route path="classroom/materials" element={<FacultyMaterials />} />
          <Route path="classroom/assessments" element={<FacultyAssessments />} />
          <Route path="classroom/grading" element={<FacultyGrading />} />

          <Route
            path="profession/career"
            element={
              <GenericFeature
                title="Professional Career Track"
                subtitle="Institutional HR appraisals and tenure track evaluations."
                icon="trending_up"
                items={MOCK_DATA.career}
                type="grid"
              />
            }
          />
          <Route path="profession/research" element={<FacultyResearch />} />
          <Route
            path="profession/publications"
            element={
              <GenericFeature
                title="Academic Publications"
                subtitle="Institutional ledger for journals, patents, and conference proceedings."
                icon="library_books"
                items={MOCK_DATA.pubs}
              />
            }
          />
          <Route
            path="profession/workshops"
            element={
              <GenericFeature
                title="Workshops & FDPs"
                subtitle="Faculty development programs and attended seminars."
                icon="workspace_premium"
                items={MOCK_DATA.workshops}
                type="grid"
              />
            }
          />
          <Route
            path="profession/grants"
            element={
              <GenericFeature
                title="Research Grants & Funding"
                subtitle="Sponsored research projects and internal seed funding."
                icon="payments"
                items={MOCK_DATA.grants}
              />
            }
          />

          <Route
            path="admin/leaves"
            element={
              <GenericFeature
                title="Leave Management System"
                subtitle="Apply, track, and manage CL, AL, and Medical leaves."
                icon="event_busy"
                items={MOCK_DATA.leaves}
              />
            }
          />
          <Route path="admin/payroll" element={<FacultyPayroll />} />
          <Route
            path="admin/clubs"
            element={
              <GenericFeature
                title="Assigned Club Activities"
                subtitle="Faculty advisory roles for student technical/cultural organizations."
                icon="groups"
                items={MOCK_DATA.clubs}
                type="grid"
              />
            }
          />
          <Route path="admin/mentees" element={<FacultyMentees />} />

          <Route path="profile" element={<Profile />} />

          <Route path="*" element={<Navigate to="dashboard" />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
