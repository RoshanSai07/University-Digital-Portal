import React from "react";

const Research = () => {
  const publications = [
    {
      title: "Quantum Neural Networks for Institutional Resource Optimization",
      journal: "IEEE Transactions on AI",
      year: 2024,
      status: "Published",
      impact: 8.42,
    },
    {
      title: "Sustainable Database Architectures in Emerging Economies",
      journal: "ACM Digital Library",
      year: 2023,
      status: "Published",
      impact: 6.88,
    },
    {
      title: "Decentralized Governance at P.A.I.N. University - A Case Study",
      journal: "Harvard Academic Press",
      year: 2026,
      status: "Under Review",
      impact: null,
    },
  ];

  const published = publications.filter((pub) => pub.status === "Published");
  const avgImpact =
    published.reduce((sum, pub) => sum + (pub.impact || 0), 0) /
    Math.max(published.length, 1);

  const stats = [
    { label: "Total Publications", value: "18" },
    { label: "Average Impact", value: avgImpact.toFixed(2) },
    { label: "Active Grants", value: "INR 42.5L" },
    { label: "Doctoral Mentees", value: "12" },
  ];

  return (
    <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end gap-5 flex-wrap">
        <div>
          <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
            Institutional Research Hub
          </h1>
          <p className="text-slate-400 text-[14px] italic mt-1">
            Publications, grants, and scholarly outputs
          </p>
        </div>
        <button className="cursor-pointer bg-brand-maroon text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-maroon/90 transition-colors">
          Grant Submission
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => (
          <div key={item.label} className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 text-center">
            <p className="text-brand-navy font-serif text-[30px] font-semibold leading-none">{item.value}</p>
            <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-2">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {publications.map((pub, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 hover:border-brand-maroon/20 transition-colors"
          >
            <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest ${
                    pub.status === "Published"
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      : "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}
                >
                  {pub.status}
                </span>
                <p className="text-brand-gold text-[10px] uppercase tracking-widest font-bold">
                  {pub.journal} | {pub.year}
                </p>
              </div>
              <p className="text-slate-400 text-[11px] uppercase tracking-widest font-bold">
                Impact: {pub.impact || "N/A"}
              </p>
            </div>

            <h4 className="text-brand-navy font-serif text-[20px] font-semibold mb-2 leading-snug">
              {pub.title}
            </h4>
            <p className="text-slate-500 italic text-[14px] leading-relaxed mb-4">
              Faculty-led research contribution under institutional excellence initiatives.
            </p>

            <div className="flex justify-end">
              <button className="cursor-pointer text-brand-maroon border border-brand-maroon/30 px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon hover:text-white transition-colors">
                View DOI Entry
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Research;
