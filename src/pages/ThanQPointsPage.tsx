import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// Interface definitions
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
  blur?: string;
}

// Glass Card Component
const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", gradient = "bg-white/20", blur = "backdrop-blur-lg" }) => (
  <div className={`${gradient} ${blur} border border-white/20 rounded-2xl shadow-xl ${className}`}>
    {children}
  </div>
);

interface Teacher {
  id: string;
  name: string;
  department: string;
  subjectName: string;
  image?: string;
}

interface ThanQFormData {
  selectedTeacher: Teacher | null;
  reason: string;
  points: string;
}

export const ThanQPointsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [thanQFormData, setThanQFormData] = useState<ThanQFormData>({
    selectedTeacher: null,
    reason: '',
    points: ''
  });
  const [thanQSuccess, setThanQSuccess] = useState(false);

  // Sample teachers data (replace with API call)
  const teachers: Teacher[] = [
    {
      id: '1',
      name: 'Preeti Gopal Jmabhe',
      department: 'Test department',
      subjectName: ''
    },
    {
      id: '2',
      name: 'Nivetha',
      department: 'Computer Science And Engineering',
      subjectName: ''
    },
    {
      id: '3',
      name: 'Santosh',
      department: '0',
      subjectName: ''
    },
    {
      id: '4',
      name: 'Nithya M S',
      department: 'Computer Science And Engineering',
      subjectName: ''
    },
    {
      id: '5',
      name: 'Keerthika R',
      department: 'HELP DEPARTMENT',
      subjectName: ''
    },
    {
      id: '6',
      name: 'Neha Tyagi',
      department: 'Computer Engineering',
      subjectName: ''
    }
  ];

  const reasonOptions = [
    'Select Reason',
    'Dedicated',
    'Good Coordination',
    'AICTE Activity Points',
    'Good Behaviour',
    'Supportive'
  ];

  // Handle ThanQ button click
  const handleThanQClick = (teacher: Teacher) => {
    setThanQFormData({
      ...thanQFormData,
      selectedTeacher: teacher
    });
    setShowAssignForm(true);
  };

  // Handle form submission
  const handleThanQSubmit = () => {
    if (thanQFormData.selectedTeacher && thanQFormData.reason && thanQFormData.points) {
      setThanQSuccess(true);
      // Reset form and go back to list
      setThanQFormData({
        selectedTeacher: null,
        reason: '',
        points: ''
      });
      setShowAssignForm(false);
      // Hide success message after 3 seconds
      setTimeout(() => {
        setThanQSuccess(false);
      }, 3000);
    }
  };

  // Render teacher list screen
  const renderTeachersList = () => (
    <div className="w-full max-w-7xl mx-auto">
      {/* Success Message */}
      {thanQSuccess && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h2 className="text-xl font-semibold text-green-700">
            ThanQ Points Sent Successfully!
          </h2>
        </div>
      )}

      {/* Header with breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">My Subjects and Teacher</h1>
        <div className="flex items-center space-x-2">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
          <span className="text-gray-500">/</span>
          <Link to="/points" className="text-sm text-blue-600 hover:text-blue-800">Points</Link>
          <span className="text-gray-500">/</span>
          <span className="text-sm text-gray-500">My Subjects and Teacher</span>
        </div>
      </div>

      {/* Controls */}
      <GlassCard className="p-6 mb-6 bg-white/90 backdrop-blur-xl">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <span>Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => setEntriesPerPage(e.target.value)}
              className="border-2 border-gray-300 rounded-md px-2 py-1"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>entries</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Search:</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-2 border-gray-300 rounded-md px-3 py-1"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sr.No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ThanQ</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teachers
                .filter(teacher => teacher.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .slice(0, parseInt(entriesPerPage))
                .map((teacher, index) => (
                  <tr key={teacher.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                        <svg className="h-6 w-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{teacher.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{teacher.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{teacher.subjectName || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleThanQClick(teacher)}
                        className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors duration-200"
                      >
                        ThanQ
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );

  // Render assign ThanQ points form
  const renderThanQForm = () => (
    <div className="w-full max-w-7xl mx-auto">
      {/* Header with breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Assign ThanQ Points</h1>
        <div className="flex items-center space-x-2">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
          <span className="text-gray-500">/</span>
          <Link to="/points/thanq-points" className="text-sm text-blue-600 hover:text-blue-800">ThanQ Points</Link>
          <span className="text-gray-500">/</span>
          <span className="text-sm text-gray-500">Assign ThanQ Points</span>
        </div>
      </div>

      {/* Teacher Header */}
      {thanQFormData.selectedTeacher && (
        <div className="bg-orange-400 text-white p-4 rounded-t-lg mb-0">
          <h2 className="text-xl font-semibold">{thanQFormData.selectedTeacher.name}</h2>
        </div>
      )}

      {/* Form */}
      <GlassCard className="p-6 bg-white/90 backdrop-blur-xl rounded-b-lg">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <div className="h-24 w-24 rounded-full bg-gray-300 flex items-center justify-center">
              <svg className="h-12 w-12 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-6">Personal Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="font-medium text-gray-700 w-20">Name:</span>
              <span className="text-gray-900">{thanQFormData.selectedTeacher?.name}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium text-gray-700 w-20">Phone:</span>
              <span className="text-gray-900">9921004007</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="font-medium text-gray-700 w-20">Email:</span>
              <span className="text-gray-900">preetijmabhe@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ThanQ Reason:<span className="text-red-500">*</span>
            </label>
            <select
              value={thanQFormData.reason}
              onChange={(e) => setThanQFormData({...thanQFormData, reason: e.target.value})}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {reasonOptions.map((reason) => (
                <option key={reason} value={reason === 'Select Reason' ? '' : reason}>
                  {reason}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Points:<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={thanQFormData.points}
              onChange={(e) => setThanQFormData({...thanQFormData, points: e.target.value})}
              placeholder="Enter Points"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleThanQSubmit}
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors duration-200"
          >
            Submit
          </button>
          <button
            onClick={() => {
              setThanQFormData({...thanQFormData, selectedTeacher: null});
              setShowAssignForm(false);
            }}
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </GlassCard>
    </div>
  );

  return (
    <div className="w-full">
      {showAssignForm ? renderThanQForm() : renderTeachersList()}
    </div>
  );
};

export default ThanQPointsPage;
