import React, { useState } from 'react';

interface TeacherListProps {
  clubId: string;
  onClose: () => void;
}

export const TeacherList: React.FC<TeacherListProps> = ({ clubId, onClose }) => {
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-6xl mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Teacher Club Member List</h2>
          <button
            onClick={onClose}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Back
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span>Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => setEntriesPerPage(e.target.value)}
                className="border rounded px-2 py-1"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              <span>entries</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Search:</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border rounded px-3 py-1"
              />
            </div>
          </div>

          <div className="overflow-x-auto border rounded">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-3 text-left border-b">Sr.NO.</th>
                  <th className="p-3 text-left border-b">Name</th>
                  <th className="p-3 text-left border-b">Email</th>
                  <th className="p-3 text-left border-b">Phone Number</th>
                  <th className="p-3 text-left border-b">Role</th>
                  <th className="p-3 text-left border-b">Type</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No data available in table
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex justify-between items-center">
            <div>Showing 0 to 0 of 0 entries</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded text-gray-500">Previous</button>
              <button className="px-3 py-1 border rounded text-gray-500">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};