import React, { useEffect, useMemo, useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";
import { facultyService } from "../../../services/facultyService";

const Materials = () => {
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [showUpload, setShowUpload] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [uploadForm, setUploadForm] = useState({
    courseId: "",
    title: "",
    type: "PDF",
    size: "",
  });

  useEffect(() => {
    facultyService.getMyCourses().then((data) => {
      setCourses(data);
      setUploadForm((prev) => ({ ...prev, courseId: data[0]?.id || "" }));
    });
  }, []);

  useEffect(() => {
    facultyService.getMaterials(courseFilter).then(setMaterials);
  }, [courseFilter]);

  const stats = useMemo(() => {
    const lectureNotes = materials.filter((item) => item.type === "PDF").length;
    const labManuals = materials.filter((item) => item.type === "Lab Guide").length;
    const presentations = materials.filter((item) => item.type === "Presentation").length;
    const assessments = materials.filter((item) => item.type === "Assignment").length;

    return [
      { label: "Lecture Notes", value: lectureNotes, icon: "description" },
      { label: "Lab Manuals", value: labManuals, icon: "science" },
      { label: "Presentations", value: presentations, icon: "slideshow" },
      { label: "Assessments", value: assessments, icon: "assignment" },
    ];
  }, [materials]);

  const handleUpload = () => {
    if (!uploadForm.courseId || !uploadForm.title || !uploadForm.size) return;

    const selectedCourse = courses.find((course) => course.id === uploadForm.courseId);
    const next = {
      id: `MAT-${Date.now()}`,
      courseId: uploadForm.courseId,
      course: `${uploadForm.courseId} - ${selectedCourse?.name || "Course"}`,
      title: uploadForm.title,
      type: uploadForm.type,
      uploadedOn: new Date().toISOString().split("T")[0],
      size: uploadForm.size,
    };

    setMaterials((prev) => [next, ...prev]);
    setShowUpload(false);
    setUploadForm({
      courseId: courses[0]?.id || "",
      title: "",
      type: "PDF",
      size: "",
    });
  };

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Academic Repository
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Courseware, guides, and resource management
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="cursor-pointer bg-brand-navy text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-navy/90 transition-colors"
          >
            Upload Resource
          </button>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-5">
              <h3 className="text-brand-maroon font-serif text-[20px] font-semibold mb-4 pb-2 border-b border-slate-100">
                Resource Metrics
              </h3>
              <div className="space-y-3">
                {stats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between border border-slate-100 rounded-sm p-3 bg-slate-50/40">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-brand-gold text-[18px]">{item.icon}</span>
                      <p className="text-slate-500 text-[12px] uppercase tracking-widest font-bold">
                        {item.label}
                      </p>
                    </div>
                    <p className="text-brand-navy font-display text-[20px] font-semibold">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-gold text-white border border-brand-gold/20 rounded-sm shadow-sm p-5">
              <h4 className="font-display text-[17px] font-semibold uppercase tracking-widest mb-3">
                Cloud Sync
              </h4>
              <p className="text-[13px] italic leading-relaxed text-white/90 mb-4">
                All uploads are mirrored to institutional CDN for student access.
              </p>
              <button className="cursor-pointer w-full bg-white text-brand-navy py-2.5 rounded-sm text-[11px] font-bold uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-colors">
                Sync All Files
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-100 rounded-sm shadow-sm p-5">
            <h3 className="text-brand-maroon font-serif text-[20px] font-semibold mb-4 pb-2 border-b border-slate-100">
              Recent Uploads
            </h3>
            <div className="space-y-3">
              {materials.map((file) => (
                <div
                  key={file.id}
                  className="border border-slate-100 rounded-sm p-4 bg-slate-50/40 hover:bg-white hover:border-brand-maroon/20 transition-colors flex justify-between items-center gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-slate-300 text-[10px] uppercase tracking-widest font-bold mb-1">
                      {file.course} | {file.type}
                    </p>
                    <h4 className="text-brand-navy text-[16px] font-semibold truncate">{file.title}</h4>
                    <p className="text-slate-400 text-[11px] uppercase tracking-widest mt-1">
                      {file.uploadedOn} | {file.size}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedMaterial(file)}
                    className="cursor-pointer text-brand-maroon text-[11px] uppercase tracking-widest font-bold border border-brand-maroon/30 px-3 py-1.5 rounded-sm hover:bg-brand-maroon hover:text-white transition-colors"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showUpload ? (
        <ActionOverlay
          title="Upload New Resource"
          subtitle="Publish materials for one of your courses"
          onClose={() => setShowUpload(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <select
              value={uploadForm.courseId}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, courseId: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.id} - {course.name}
                </option>
              ))}
            </select>
            <select
              value={uploadForm.type}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, type: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              <option>PDF</option>
              <option>Presentation</option>
              <option>Lab Guide</option>
              <option>Assignment</option>
              <option>Question Bank</option>
            </select>
            <input
              value={uploadForm.title}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Resource title"
              className="border border-slate-200 p-3 text-sm md:col-span-2"
            />
            <input
              value={uploadForm.size}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, size: e.target.value }))}
              placeholder="File size (eg. 5.4 MB)"
              className="border border-slate-200 p-3 text-sm md:col-span-2"
            />
          </div>
          <button
            onClick={handleUpload}
            className="cursor-pointer w-full mt-4 bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
          >
            Upload Resource
          </button>
        </ActionOverlay>
      ) : null}

      {selectedMaterial ? (
        <ActionOverlay
          title="Resource Details"
          subtitle={`${selectedMaterial.course} | ${selectedMaterial.id}`}
          onClose={() => setSelectedMaterial(null)}
        >
          <div className="space-y-4">
            <Detail label="Title" value={selectedMaterial.title} />
            <Detail label="Type" value={selectedMaterial.type} />
            <Detail label="Uploaded On" value={selectedMaterial.uploadedOn} />
            <Detail label="Size" value={selectedMaterial.size} />
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const Detail = ({ label, value }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className="text-brand-navy text-[14px] font-medium">{value}</p>
  </div>
);

export default Materials;
