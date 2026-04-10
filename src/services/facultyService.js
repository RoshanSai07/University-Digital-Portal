import {
  FACULTY,
  STUDENTS,
  TEACHERS,
  MOCK_CREDENTIALS,
  FACULTY_COURSES,
  FACULTY_TIMETABLE,
  FACULTY_MATERIALS,
  FACULTY_ASSESSMENTS,
} from "../mock/mockData";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getTodayKey = () =>
  new Date().toLocaleDateString("en-US", { weekday: "long" });

export const facultyService = {
  authenticate: async (id, password) => {
    await delay(400);
    const match = MOCK_CREDENTIALS.find(
      (cred) =>
        cred.id === id && cred.password === password && cred.role === "faculty",
    );
    return match || null;
  },

  getProfile: async () => {
    await delay(300);
    return FACULTY;
  },

  getSchedule: async () => {
    await delay(400);
    const today = getTodayKey();
    return FACULTY_TIMETABLE[today] || FACULTY_TIMETABLE.Monday || [];
  },

  getWeeklySchedule: async () => {
    await delay(350);
    return FACULTY_TIMETABLE;
  },

  getMyCourses: async () => {
    await delay(300);
    return FACULTY_COURSES;
  },

  getAttendance: async (courseId) => {
    await delay(600);
    return STUDENTS.slice(0, 30).map((student, idx) => ({
      id: student.id,
      name: student.name,
      batch: student.batch,
      dept: student.dept,
      courseId,
      attendance: student.attendance,
      status: idx % 7 === 0 ? "Absent" : "Present",
    }));
  },

  getAssessments: async (courseId) => {
    await delay(400);
    const list =
      courseId && courseId !== "ALL"
        ? FACULTY_ASSESSMENTS.filter((item) => item.courseId === courseId)
        : FACULTY_ASSESSMENTS;

    return list;
  },

  getMaterials: async (courseId) => {
    await delay(350);
    const list =
      courseId && courseId !== "ALL"
        ? FACULTY_MATERIALS.filter((item) => item.courseId === courseId)
        : FACULTY_MATERIALS;

    return list;
  },

  getGrades: async () => {
    await delay(500);
    return STUDENTS.slice(0, 30).map((student, idx) => ({
      id: student.id,
      name: student.name,
      cat1: 30 + (idx % 20),
      cat2: idx % 5 === 0 ? null : 28 + (idx % 22),
      quiz1: 8 + (idx % 7),
      final: null,
      grade:
        idx % 6 === 0
          ? "S"
          : idx % 6 === 1
            ? "A"
            : idx % 6 === 2
              ? "B+"
              : idx % 6 === 3
                ? "B"
                : idx % 6 === 4
                  ? "C"
                  : "F",
    }));
  },

  getAllTeachers: async () => {
    await delay(300);
    return TEACHERS;
  },
};
