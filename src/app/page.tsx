import Link from "next/link";
import StatsCard from "@/components/StatsCard";
import ComplaintCard from "@/components/ComplaintCard";
import { SelectComplaint } from "@/db/schema";

async function getStats() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/stats`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getRecentComplaints(): Promise<SelectComplaint[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/complaints?page=1&limit=5`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const stats = await getStats();
  const recentComplaints = await getRecentComplaints();

  return (
    <div className="animate-fade-in bg-gray-50/50 dark:bg-gray-950 transition-colors duration-300">
      
      {/* 1. HERO SECTION */}
      <section
        className="relative text-white bg-cover bg-center"
        style={{ backgroundImage: "url('/campus-bg.webp')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-blue-900/80 to-black/90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full text-sm mb-8 font-medium tracking-wide">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              Portal is live
            </div>
            
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-8">
              Your Campus,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 drop-shadow-lg">
                Your Voice
              </span>
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-200 mb-12 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
              Report facility issues, safety concerns, and maintenance problems. Track every complaint until it's fully resolved.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/submit"
                className="inline-flex items-center justify-center gap-3 bg-white text-blue-900 font-extrabold px-8 py-4 rounded-full text-lg hover:bg-blue-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-1 transform"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                Report an Issue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-20">
        <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tight transition-colors">About Us</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 hover:shadow-md transition-all duration-300">
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed font-medium transition-colors">
              Marwari College, Bhagalpur, established in 1941, is a constituent college of Tilka Manjhi Bhagalpur University. The college offers Intermediate courses in Commerce, Arts and Science, along with undergraduate and postgraduate programs in Commerce, Arts, and Science, as well as vocational courses including BBA, BCA, BIT, and B.Sc. (Biotech).
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mt-6 font-medium transition-colors">
              This Complaint Portal was built to give every student and faculty member a direct, transparent way to report campus issues and track their resolution — because a better campus starts with being heard.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 rounded-3xl border border-blue-100 dark:border-gray-700 p-8 text-center hover:shadow-md transition-all duration-300">
            <div className="w-28 h-28 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-4xl font-black text-blue-700 dark:text-blue-400 mx-auto mb-6 transition-colors">
              SJ
            </div>
            <p className="text-xl font-black text-gray-900 dark:text-white transition-colors">Prof. (Dr.) Sanjay Kumar Jha</p>
            <p className="text-md text-blue-600 dark:text-blue-400 font-semibold mt-1 transition-colors">Principal, Marwari College</p>
          </div>
        </div>
      </section>

      {/* 3. CONTACT US SECTION */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-20">
        <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tight transition-colors">Contact Us</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 space-y-8 hover:shadow-md transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-gray-700 flex items-center justify-center text-2xl shrink-0 transition-colors">📍</div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white transition-colors">Address</p>
                <p className="text-gray-600 dark:text-gray-300 font-medium mt-1 transition-colors">Marwari College, Sitanabad, Bhagalpur, Bihar 812007</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-green-50 dark:bg-gray-700 flex items-center justify-center text-2xl shrink-0 transition-colors">📞</div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white transition-colors">Phone</p>
                <p className="text-gray-600 dark:text-gray-300 font-medium mt-1 transition-colors">0641-2422768</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-gray-700 flex items-center justify-center text-2xl shrink-0 transition-colors">✉️</div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white transition-colors">Email</p>
                <p className="text-gray-600 dark:text-gray-300 font-medium mt-1 transition-colors">marwaricollegebgp@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">
            <div className="bg-gray-50 dark:bg-gray-700 border-b border-gray-100 dark:border-gray-600 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm transition-colors">
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                <span className="text-lg">🚉</span>
                <span><span className="font-bold text-gray-900 dark:text-white">Bhagalpur Jn</span> to College: <span className="font-black text-blue-600 dark:text-blue-400">~2 km</span></span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                <span className="text-lg">🎓</span>
                <span>College to <span className="font-bold text-gray-900 dark:text-white">TMBU</span>: <span className="font-black text-blue-600 dark:text-blue-400">~0.5 km</span></span>
              </div>
            </div>
            <iframe
              title="Marwari College Location"
              src="https://www.google.com/maps?q=Marwari+College+Bhagalpur&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px", flexGrow: 1 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-20">
        <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tight transition-colors">Employee Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-blue-50 dark:bg-gray-700 flex items-center justify-center text-2xl font-black text-blue-700 dark:text-blue-400 mx-auto mb-4 transition-colors">
              RK 
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Ravi Kumar</p>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1 transition-colors">Complaint Coordinator</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-amber-50 dark:bg-gray-700 flex items-center justify-center text-2xl font-black text-amber-700 dark:text-amber-400 mx-auto mb-4 transition-colors">
              SD
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Sunita Devi</p>
            <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mt-1 transition-colors">Maintenance Head</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-emerald-50 dark:bg-gray-700 flex items-center justify-center text-2xl font-black text-emerald-700 dark:text-emerald-400 mx-auto mb-4 transition-colors">
              AS
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Amit Singh</p>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1 transition-colors">IT Support</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-24 h-24 rounded-full bg-purple-50 dark:bg-gray-700 flex items-center justify-center text-2xl font-black text-purple-700 dark:text-purple-400 mx-auto mb-4 transition-colors">
              PM
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Priya Mishra</p>
            <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mt-1 transition-colors">Security In-charge</p>
          </div>
        </div>
      </section>

      {/* 5. RECENT COMPLAINTS */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 mt-4 rounded-t-3xl bg-gradient-to-b from-blue-50/50 dark:from-gray-900 to-transparent border-t border-blue-100 dark:border-gray-800 transition-colors duration-300">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight transition-colors">Recent Complaints</h3>
            <div className="hidden sm:flex items-center gap-2 bg-red-100 dark:bg-red-900/30 px-3 py-1 rounded-full border border-red-200 dark:border-red-800 transition-colors">
               <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
               <span className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wider transition-colors">Live Feed</span>
            </div>
          </div>
        </div>

        {recentComplaints.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {recentComplaints.map((complaint) => (
              <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-16 text-center transition-all duration-300">
            <span className="text-6xl block mb-6 animate-bounce">📝</span>
            <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-3 transition-colors">No Complaints Yet</h4>
            <p className="text-gray-500 dark:text-gray-400 font-medium text-lg mb-8 transition-colors">Be the first to report an issue on campus.</p>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 bg-blue-700 text-white font-bold px-8 py-4 rounded-full hover:bg-blue-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Submit First Complaint
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}