import React from 'react';
import { 
  Award, 
  Book, 
  Users, 
  GraduationCap, 
  Star
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Class Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Class Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">32</div>
                <div className="text-sm text-gray-600">Total Students</div>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">156</div>
                <div className="text-sm text-gray-600">Points Awarded Today</div>
              </div>
            </div>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mr-4">
                <Book className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">8</div>
                <div className="text-sm text-gray-600">Active Assignments</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Student Achievements */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Student Achievements</h2>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mr-4">
              <GraduationCap className="h-6 w-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-900">Rahul Patel</h3>
              <p className="text-sm text-gray-600">Completed Advanced Mathematics Module</p>
            </div>
            <div className="text-green-600 font-medium">+25 points</div>
          </div>
          
          <div className="flex items-center p-4 bg-gray-50 rounded-lg">
            <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mr-4">
              <Star className="h-6 w-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-900">Priya Sharma</h3>
              <p className="text-sm text-gray-600">Won Science Project Competition</p>
            </div>
            <div className="text-green-600 font-medium">+50 points</div>
          </div>
        </div>
      </div>
    </div>
  );
};