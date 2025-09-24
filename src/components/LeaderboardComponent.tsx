import React from 'react';
import { Users, School } from 'lucide-react';

interface StudentData {
  rank: number;
  name: string;
  school: string;
  points: number;
  image?: string;
}

const studentData: StudentData[] = [
  {
    rank: 1,
    name: "Saumya Pani",
    school: "College Of Engineering Pune",
    points: 2129161
  },
  {
    rank: 2,
    name: "BluePlanet10 MID10 LAST10",
    school: "",
    points: 94321
  },
  {
    rank: 3,
    name: "11928 MID28 LAST28",
    school: "",
    points: 68224
  },
  {
    rank: 4,
    name: "test t test",
    school: "College Of Engineering Pune",
    points: 39240
  },
  {
    rank: 5,
    name: "abhishek Roka",
    school: "PVP College",
    points: 6542
  },
  {
    rank: 6,
    name: "Madhuri V Deshmukh",
    school: "College Of Engineering Pune",
    points: 6540
  },
  {
    rank: 7,
    name: "test",
    school: "College Of Engineering Pune",
    points: 6290
  }
];

interface LeaderboardProps {
  studentData: {
    rank: number;
    name: string;
    school: string;
    points: number;
    image?: string;
  }[];
  schoolData: {
    rank: number;
    name: string;
    location: string;
    points: number;
  }[];
}

export const LeaderboardComponent: React.FC<LeaderboardProps> = ({
  studentData,
  schoolData
}) => {
  const [activeTab, setActiveTab] = React.useState<'students' | 'schools'>('students');

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('students')}
          className={`flex items-center px-4 py-2 rounded-lg ${
            activeTab === 'students'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Users className="w-4 h-4 mr-2" />
          Top Students
        </button>
        <button
          onClick={() => setActiveTab('schools')}
          className={`flex items-center px-4 py-2 rounded-lg ${
            activeTab === 'schools'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <School className="w-4 h-4 mr-2" />
          Top Schools
        </button>
      </div>

      {/* Content */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rank
              </th>
              {activeTab === 'students' && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profile
                </th>
              )}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {activeTab === 'students' ? 'Student Name' : 'School Name'}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {activeTab === 'students' ? 'School' : 'Location'}
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Points
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {(activeTab === 'students' ? studentData : schoolData).map((item) => (
              <tr key={item.rank} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  #{item.rank}
                </td>
                {activeTab === 'students' && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-full"
                        />
                      ) : (
                        <span className="text-primary-600 font-medium">
                          {item.name.charAt(0)}
                        </span>
                      )}
                    </div>
                  </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {item.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {activeTab === 'students' ? item.school : (item as any).location}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-primary-600">
                  {item.points.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Points Progress Section */}
      <div className="mt-8 bg-white rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4">Points Progress</h3>
        {studentData.map((student) => (
          <div key={student.rank} className="mb-4">
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">{student.name}</span>
              <span className="text-sm font-medium text-purple-600">{student.points.toLocaleString()}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-purple-600 h-2.5 rounded-full"
                style={{ width: `${(student.points / 2129161) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};