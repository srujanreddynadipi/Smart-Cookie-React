import React, { useEffect, useState } from 'react';

interface SchoolInfo {
  school_name?: string;
  school_id?: string | number;
  group_name?: string;
  city?: string;
  is_admin?: boolean;
  // Points fields from login API
  school_balance_point?: number;
  balance_blue_points?: number;
  balance_water_point?: number;
  assign_friendship_points?: number;
  assign_brown_points?: number;
  balance_gray_points?: number;
  assign_gold_points?: number;
}



const SchoolDashboard: React.FC = () => {
  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Read school info from localStorage (set after login)
    try {
      const raw = localStorage.getItem('schoolInfo');
      if (raw) {
        setSchoolInfo(JSON.parse(raw));
      }
    } catch {
      setSchoolInfo(null);
    }
    setLoading(false);
  }, []);

  // Helper: extract all point types from schoolInfo (from login API)
  function getPointTypeSummary(school: SchoolInfo | null) {
    if (!school) return [];
    return [
      { label: 'Reward Points', value: school.school_balance_point ?? 0, color: 'bg-green-600', text: 'text-white' },
      { label: 'Blue Points', value: school.balance_blue_points ?? 0, color: 'bg-blue-700', text: 'text-white' },
      { label: 'Water Points', value: school.balance_water_point ?? 0, color: 'bg-sky-400', text: 'text-white' },
      { label: 'Friendship Points', value: school.assign_friendship_points ?? 0, color: 'bg-yellow-500', text: 'text-white' },
      { label: 'Brown Points', value: school.assign_brown_points ?? 0, color: 'bg-red-700', text: 'text-white' },
      { label: 'Gray Points', value: school.balance_gray_points ?? 0, color: 'bg-gray-400', text: 'text-black' },
      { label: 'Gold Points', value: school.assign_gold_points ?? 0, color: 'bg-yellow-300', text: 'text-black' },
    ];
  }

  const pointTypeSummary = getPointTypeSummary(schoolInfo);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex flex-col items-center p-8">
      <div className="w-full max-w-5xl">
        {/* Top Header */}
        <div className="flex items-center justify-between bg-white/80 rounded-2xl shadow-lg px-8 py-4 mb-8 border border-gray-200">
          <div className="flex flex-col items-center w-full">
            {schoolInfo?.school_name && (
              <span className="text-3xl font-black text-gray-800">{schoolInfo.school_name}</span>
            )}
            {schoolInfo?.city && (
              <span className="text-lg text-gray-600 font-semibold mt-1">{schoolInfo.city}</span>
            )}
          </div>
          <div className="flex flex-col items-end text-right">
            {schoolInfo?.is_admin && (
              <div className="text-xs text-gray-700">School Admin</div>
            )}
            {schoolInfo?.school_id && (
              <div className="text-xs text-gray-700">SchoolID : <span className="font-bold">{schoolInfo.school_id}</span></div>
            )}
            {schoolInfo?.group_name && (
              <div className="text-xs text-gray-700">Group Name : <span className="font-bold">{schoolInfo.group_name}</span></div>
            )}
          </div>
        </div>

        {/* Points Cards */}
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pointTypeSummary.map((pt, idx) => (
            <div
              key={idx}
              className={`rounded-xl shadow-lg p-6 flex flex-col items-center justify-center ${pt.color} border-2 border-white/40`}
              style={{ minWidth: 180 }}
            >
              <div className={`text-3xl font-black ${pt.text}`}>{Number(pt.value).toLocaleString()}</div>
              <div className={`mt-2 text-lg font-semibold ${pt.text}`}>{pt.label}</div>
            </div>
          ))}
        </div>

        {loading && <div className="text-center text-gray-500">Loading...</div>}
        {!schoolInfo && !loading && <div className="text-center text-gray-500">No school info found. Please login.</div>}
      </div>
    </div>
  );
};

export default SchoolDashboard;
