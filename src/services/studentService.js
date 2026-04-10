import {
  STUDENTS,
  COURSES,
  TEACHERS,
  STUDENT_REGISTERED_COURSES,
  MOCK_CREDENTIALS,
} from "../mock/mockData";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper: enrich a registered course entry with full course + teacher details
const enrichCourse = (reg) => {
  const course = COURSES.find((c) => c.id === reg.courseId) || {};
  const teacher = TEACHERS.find((t) => t.id === course.faculty) || {};
  return { ...course, ...reg, teacher };
};

export const studentService = {
  // Login validation against mock credentials
  authenticate: async (id, password) => {
    await delay(400);
    const match = MOCK_CREDENTIALS.find(
      (c) => c.id === id && c.password === password && c.role === "student",
    );
    return match || null;
  },

  // Profile of the logged-in student (falls back to first student for demo)
  getProfile: async (id) => {
    await delay(400);
    return STUDENTS.find((s) => s.id === id) || STUDENTS[0];
  },

  // All courses in the catalogue
  getAllCourses: async () => {
    await delay(300);
    return COURSES.map((c) => ({
      ...c,
      teacher: TEACHERS.find((t) => t.id === c.faculty) || {},
    }));
  },

  // Registered courses for the current semester (with teacher info)
  getRegisteredCourses: async () => {
    await delay(400);
    return STUDENT_REGISTERED_COURSES.map(enrichCourse);
  },

  // Attendance per registered course
  getAttendance: async () => {
    await delay(500);
    return STUDENT_REGISTERED_COURSES.map((reg) => {
      const course = COURSES.find((c) => c.id === reg.courseId) || {};
      return {
        courseId: reg.courseId,
        name: course.name,
        type: course.type,
        slots: course.slots,
        attendance: reg.attendance,
        status: reg.attendance >= 75 ? "Safe" : "Shortage",
      };
    });
  },

  // Upcoming assessments
  getAssessments: async () => {
    await delay(400);
    return [
      {
        id: "CAT-001",
        courseId: "CSE2001",
        name: "Cycle Test 1 — DBMS",
        date: "2026-04-12",
        type: "CAT",
        maxMarks: 50,
        scored: 38,
      },
      {
        id: "CAT-002",
        courseId: "CSE3001",
        name: "Cycle Test 1 — OS",
        date: "2026-04-14",
        type: "CAT",
        maxMarks: 50,
        scored: 42,
      },
      {
        id: "QZ-001",
        courseId: "MAT2001",
        name: "Quiz 1 — Applied Statistics",
        date: "2026-04-18",
        type: "Quiz",
        maxMarks: 15,
        scored: 12,
      },
      {
        id: "CAT-003",
        courseId: "CSE2002",
        name: "Cycle Test 1 — COA",
        date: "2026-04-20",
        type: "CAT",
        maxMarks: 50,
        scored: null,
      },
      {
        id: "CAT-004",
        courseId: "CSE2001",
        name: "Cycle Test 2 — DBMS",
        date: "2026-05-08",
        type: "CAT",
        maxMarks: 50,
        scored: null,
      },
      {
        id: "FIN-001",
        courseId: "CSE1001",
        name: "Final Exam — Problem Solving",
        date: "2026-06-02",
        type: "Final",
        maxMarks: 100,
        scored: null,
      },
    ];
  },

  // Payments / fee records for a student
  getPayments: async (id) => {
    await delay(500);
    const student = STUDENTS.find((s) => s.id === id) || STUDENTS[0];
    return student.payments;
  },

  // Timetable (current week schedule from registered courses)
  getTimetable: async () => {
    await delay(400);
    return [
      {
        day: "Monday",
        courseId: "CSE2001",
        name: "Database Management Systems",
        time: "09:00–10:00",
        room: "CB-411",
        type: "Lecture",
        slot: "C1",
      },
      {
        day: "Monday",
        courseId: "CSE3001",
        name: "Operating Systems",
        time: "10:00–11:00",
        room: "CB-502",
        type: "Lecture",
        slot: "E1",
      },
      {
        day: "Monday",
        courseId: "CSE3001L",
        name: "Operating Systems (Lab)",
        time: "02:00–04:00",
        room: "OS Lab 1",
        type: "Lab",
        slot: "L41-L42",
      },
      {
        day: "Tuesday",
        courseId: "CSE2002",
        name: "Computer Organization & Arch.",
        time: "09:00–10:00",
        room: "CB-307",
        type: "Lecture",
        slot: "D1",
      },
      {
        day: "Tuesday",
        courseId: "MAT2001",
        name: "Applied Statistics",
        time: "11:00–12:00",
        room: "LH-101",
        type: "Lecture",
        slot: "G1",
      },
      {
        day: "Tuesday",
        courseId: "CSE2001L",
        name: "Database Management Systems (Lab)",
        time: "02:00–04:00",
        room: "DB Lab 2",
        type: "Lab",
        slot: "L31-L32",
      },
      {
        day: "Wednesday",
        courseId: "CSE2001",
        name: "Database Management Systems",
        time: "09:00–10:00",
        room: "CB-411",
        type: "Lecture",
        slot: "TC1",
      },
      {
        day: "Wednesday",
        courseId: "CSE2002",
        name: "Computer Organization & Arch.",
        time: "10:00–11:00",
        room: "CB-307",
        type: "Lecture",
        slot: "TD1",
      },
      {
        day: "Thursday",
        courseId: "CSE3001",
        name: "Operating Systems",
        time: "09:00–10:00",
        room: "CB-502",
        type: "Lecture",
        slot: "TE1",
      },
      {
        day: "Thursday",
        courseId: "MAT2001",
        name: "Applied Statistics",
        time: "11:00–12:00",
        room: "LH-101",
        type: "Lecture",
        slot: "TG1",
      },
      {
        day: "Friday",
        courseId: "CSE2001",
        name: "Database Management Systems",
        time: "09:00–10:00",
        room: "CB-411",
        type: "Lecture",
        slot: "C1",
      },
      {
        day: "Friday",
        courseId: "CSE2002",
        name: "Computer Organization & Arch.",
        time: "10:00–11:00",
        room: "CB-307",
        type: "Lecture",
        slot: "D1",
      },
    ];
  },
};
