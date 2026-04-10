import React, { useState } from "react";
import { CLUBS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Clubs = () => {
  const [selectedClub, setSelectedClub] = useState(null);
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Student Clubs and Societies
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Engagement, Leadership, and Campus Culture
            </p>
          </div>
          <button
            onClick={() => setIsJoinOpen(true)}
            className="cursor-pointer bg-brand-gold text-white px-8 py-3 rounded-sm flex items-center gap-4 shadow-lg shadow-brand-gold/20 hover:translate-y-[-1px] transition-all"
          >
            <span className="material-symbols-outlined text-white">groups</span>
            <p className="font-display font-medium text-[14px] uppercase tracking-widest text-white">
              Join a Society
            </p>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {CLUBS.map((club) => (
            <div key={club.id} className="bg-white border border-slate-100 shadow-sm group hover:shadow-md transition-all rounded-sm overflow-hidden relative flex flex-col">
              <div className="h-48 bg-slate-100 relative overflow-hidden">
                <img src={club.image} alt={club.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-brand-navy/80 text-white font-sans text-[10px] font-bold uppercase tracking-widest backdrop-blur-md rounded-sm">
                    {club.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-brand-navy font-serif text-[22px] font-semibold mb-4 group-hover:text-brand-maroon transition-colors">
                    {club.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-8">
                    <span className="material-symbols-outlined text-brand-gold text-[18px]">group</span>
                    <p className="text-slate-400 font-sans text-[13px] font-medium italic">
                      {club.members} Active Members
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedClub(club)}
                  className="cursor-pointer w-full border-2 border-brand-maroon text-brand-maroon font-display font-bold py-3 text-[13px] uppercase tracking-[0.15em] rounded-sm hover:bg-brand-maroon hover:text-white transition-all"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50/50 p-12 text-center rounded-sm border border-slate-100">
          <p className="text-slate-400 font-serif italic text-[18px] max-w-2xl mx-auto opacity-70">
            The strength of P.A.I.N. University lies in the diversity of student societies. Find your community and lead with innovation.
          </p>
        </div>
      </div>

      {selectedClub ? (
        <ActionOverlay
          title={selectedClub.name}
          subtitle={`${selectedClub.id} | ${selectedClub.category}`}
          onClose={() => setSelectedClub(null)}
        >
          <div className="space-y-4">
            <p className="text-slate-500 text-sm">
              This club currently has {selectedClub.members} active members. The society conducts weekly activities, mentorship sessions, and inter-college participation drives.
            </p>
            <button
              onClick={() => setSelectedClub(null)}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Request Membership
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {isJoinOpen ? (
        <ActionOverlay
          title="Join a Society"
          subtitle="Submit your primary club preference"
          onClose={() => setIsJoinOpen(false)}
        >
          <div className="space-y-4">
            <select className="w-full border border-slate-200 px-4 py-3 text-sm">
              {CLUBS.map((club) => (
                <option key={club.id} value={club.id}>
                  {club.name}
                </option>
              ))}
            </select>
            <textarea rows={4} placeholder="Why do you want to join this club?" className="w-full border border-slate-200 p-3 text-sm" />
            <button
              onClick={() => setIsJoinOpen(false)}
              className="cursor-pointer w-full bg-brand-gold text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Submit Interest Form
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Clubs;


