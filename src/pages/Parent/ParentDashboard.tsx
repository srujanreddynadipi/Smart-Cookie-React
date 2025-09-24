import React from 'react';
import { 
  Award, 
  User
} from 'lucide-react';

export const ParentDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Children Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Children Overview</h2>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Rahul Kumar</h3>
                <p className="text-sm text-gray-600">Grade 10 - Science</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-3 rounded-md">
                <div className="text-lg font-bold text-primary-600">450</div>
                <div className="text-sm text-gray-600">Total Points</div>
              </div>
              <div className="bg-white p-3 rounded-md">
                <div className="text-lg font-bold text-green-600">15</div>
                <div className="text-sm text-gray-600">Awards</div>
              </div>
              <div className="bg-white p-3 rounded-md">
                <div className="text-lg font-bold text-blue-600">92%</div>
                <div className="text-sm text-gray-600">Attendance</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activities</h2>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center mr-4">
              <Award className="h-5 w-5 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <p className="text-sm font-medium text-gray-900">Mathematics Achievement</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <p className="text-sm text-gray-600">Scored 95% in Advanced Mathematics Test</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};