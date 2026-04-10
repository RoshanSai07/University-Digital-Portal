import React, { useEffect, useMemo, useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";
import { facultyService } from "../../../services/facultyService";

const Assessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [showCreate, setShowCreate] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [form, setForm] = useState({
    kind: "Quiz",
    courseId: "",
    title: "",
    publishDate: "",
    dueDate: "",
    maxMarks: 10,
    status: "Draft",
  });

  useEffect(() => {
    facultyService.getMyCourses().then((data) => {
      setCourses(data);
      setForm((prev) => ({ ...prev, courseId: data[0]?.id || "" }));
    });
  }, []);

  useEffect(() => {
    facultyService.getAssessments(courseFilter).then(setAssessments);
  }, [courseFilter]);

  const stats = useMemo(() => {
    const total = assessments.length;
    const quizCount = assessments.filter((item) => item.kind === "Quiz").length;
    const assignmentCount = assessments.filter((item) => item.kind === "Assignment").length;
    const published = assessments.filter((item) => item.status === "Published").length;

    return { total, quizCount, assignmentCount, published };
  }, [assessments]);

  const handleCreateAssessment = () => {
    if (!form.courseId || !form.title || !form.dueDate || !form.publishDate) return;

    const selectedCourse = courses.find((course) => course.id === form.courseId);
    const next = {
      id: `ASMT-${Date.now()}`,
      courseId: form.courseId,
      course: `${form.courseId} - ${selectedCourse?.name || "Course"}`,
      kind: form.kind,
      title: form.title,
      publishDate: form.publishDate,
      dueDate: form.dueDate,
      maxMarks: Number(form.maxMarks),
      status: form.status,
      submissions: 0,
      totalStudents: 68,
    };

    setAssessments((prev) => [next, ...prev]);
    setShowCreate(false);
    setForm({
      kind: "Quiz",
      courseId: courses[0]?.id || "",
      title: "",
      publishDate: "",
      dueDate: "",
      maxMarks: 10,
      status: "Draft",
    });
  };

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Assessment Portal
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Create quizzes and assignments across all handled courses
            </p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="cursor-pointer bg-brand-maroon text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-maroon/90 transition-colors"
          >
            New Quiz/Assignment
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard label="Total Assessments" value={`${stats.total}`} />
          <StatCard label="Quizzes" value={`${stats.quizCount}`} />
          <StatCard label="Assignments" value={`${stats.assignmentCount}`} />
          <StatCard label="Published" value={`${stats.published}`} />
        </div>

        <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-4">
          <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-2">
            Filter by Course
          </label>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="border border-slate-200 p-2.5 text-sm w-full md:w-80"
          >
            <option value="ALL">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.id} - {course.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-4">
          {assessments.map((assessment) => (
            <div
              key={assessment.id}
              className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 hover:border-brand-maroon/20 transition-colors"
            >
              <div className="flex justify-between items-start gap-4 flex-wrap mb-3">
                <div>
                  <p className="text-slate-300 text-[10px] uppercase tracking-widest font-bold mb-1">
                    {assessment.course}
                  </p>
                  <h4 className="text-brand-navy font-serif text-[20px] font-semibold leading-tight">
                    {assessment.title}
                  </h4>
                </div>
                <span
                  className={`px-3 py-1 rounded-sm text-[10px] uppercase tracking-widest font-bold ${
                    assessment.status === "Published"
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      : "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}
                >
                  {assessment.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                <Mini label="Type" value={assessment.kind} />
                <Mini label="Max Marks" value={`${assessment.maxMarks}`} />
                <Mini label="Publish Date" value={assessment.publishDate} />
                <Mini label="Due Date" value={assessment.dueDate} />
              </div>

              <div className="flex justify-between items-center gap-3 flex-wrap border-t border-slate-100 pt-3">
                <p className="text-slate-500 text-[12px] uppercase tracking-widest font-bold">
                  Submissions: {assessment.submissions}/{assessment.totalStudents}
                </p>
                <button
                  onClick={() => setSelectedAssessment(assessment)}
                  className="cursor-pointer border border-brand-maroon/30 text-brand-maroon px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon hover:text-white transition-colors"
                >
                  View Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCreate ? (
        <ActionOverlay
          title="Create New Assessment"
          subtitle="Publish a quiz or assignment for one of your courses"
          onClose={() => setShowCreate(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <select
              value={form.kind}
              onChange={(e) => setForm((prev) => ({ ...prev, kind: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              <option>Quiz</option>
              <option>Assignment</option>
            </select>
            <select
              value={form.courseId}
              onChange={(e) => setForm((prev) => ({ ...prev, courseId: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.id} - {course.name}
                </option>
              ))}
            </select>
            <input
              placeholder="Assessment title"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              className="border border-slate-200 p-3 text-sm md:col-span-2"
            />
            <input
              type="date"
              value={form.publishDate}
              onChange={(e) => setForm((prev) => ({ ...prev, publishDate: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            />
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            />
            <input
              type="number"
              min="1"
              value={form.maxMarks}
              onChange={(e) => setForm((prev) => ({ ...prev, maxMarks: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
              placeholder="Max marks"
            />
            <select
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              <option>Draft</option>
              <option>Published</option>
            </select>
          </div>
          <button
            onClick={handleCreateAssessment}
            className="cursor-pointer w-full mt-4 bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
          >
            Save Assessment
          </button>
        </ActionOverlay>
      ) : null}

      {selectedAssessment ? (
        <ActionOverlay
          title="Assessment Details"
          subtitle={`${selectedAssessment.course} | ${selectedAssessment.id}`}
          onClose={() => setSelectedAssessment(null)}
        >
          <div className="space-y-4">
            <Mini label="Title" value={selectedAssessment.title} large />
            <Mini label="Type" value={selectedAssessment.kind} large />
            <Mini label="Status" value={selectedAssessment.status} large />
            <Mini label="Publish Date" value={selectedAssessment.publishDate} large />
            <Mini label="Due Date" value={selectedAssessment.dueDate} large />
            <Mini
              label="Submissions"
              value={`${selectedAssessment.submissions}/${selectedAssessment.totalStudents}`}
              large
            />
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const StatCard = ({ label, value }) => (
  <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 text-center">
    <p className="text-brand-navy font-serif text-[34px] font-semibold leading-none">{value}</p>
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-2">{label}</p>
  </div>
);

const Mini = ({ label, value, large = false }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className={`text-brand-navy font-medium ${large ? "text-[14px]" : "text-[12px]"}`}>{value}</p>
  </div>
);

export default Assessments;
