import React, { useState } from 'react';
import { DashboardPage } from './DashboardPage';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import bronzeMedal from '../assets/points-medal/Bronze.jpg';
import goldMedal from '../assets/points-medal/Gold.jpg';
import silverMedal from '../assets/points-medal/Silver.jpg';
import Medal from '../assets/points-medal/Medal.png';

interface Reward {
  id: number;
  image: string;
  name: string;
  points: number;
}

interface SelfMotivationItem {
  id: number;
  name: string;
  image: string;
  selected: boolean;
}

interface WaterPoints {
  balance: number;
  cardNo: string;
}

interface SoftReward {
  id: number;
  name: string;
  points: number;
  image: string;
}

// Add new interfaces
interface Student {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  friendshipPoints: number;
}

interface SharePointsData {
  selectedStudent: Student | null;
  reason: string;
  pointsType: string;
  points: string;
}

export const PointsPage: React.FC = () => {
  const navigate = useNavigate();
  const [motivationSuccess, setMotivationSuccess] = useState<boolean>(false);
  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [purchaseSuccess, setPurchaseSuccess] = useState<boolean>(false);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [motivationItems, setMotivationItems] = useState<SelfMotivationItem[]>([
  { 
    id: 1, 
    name: 'Hi Media', 
    image: 'https://cdn-icons-png.flaticon.com/512/1384/1384063.png', 
    selected: false 
  },
  { 
    id: 2, 
    name: 'Google Chat', 
    image: 'https://cdn-icons-png.flaticon.com/512/2991/2991147.png', 
    selected: false 
  },
  { 
    id: 3, 
    name: 'Twitter', 
    image: 'https://cdn-icons-png.flaticon.com/512/733/733579.png', 
    selected: false 
  },
  { 
    id: 4, 
    name: 'Foursquare', 
    image: 'https://cdn-icons-png.flaticon.com/512/145/145837.png', 
    selected: false 
  },
  { 
    id: 5, 
    name: 'Ola Cabs', 
    image: 'https://cdn-icons-png.flaticon.com/512/2089/2089582.png', 
    selected: false 
  },
  { 
    id: 6, 
    name: 'Quora', 
    image: 'https://cdn-icons-png.flaticon.com/512/2111/2111466.png', 
    selected: false 
  },
  { 
    id: 7, 
    name: 'Amazon Shopping', 
    image: 'https://cdn-icons-png.flaticon.com/512/5968/5968217.png', 
    selected: false 
  },
  { 
    id: 8, 
    name: 'Coursera Learning', 
    image: 'https://cdn-icons-png.flaticon.com/512/5968/5968539.png', 
    selected: false 
  },
  { 
    id: 9, 
    name: 'Udemy Courses', 
    image: 'https://cdn-icons-png.flaticon.com/512/2306/2306173.png', 
    selected: false 
  },
  { 
    id: 10, 
    name: 'WhatsApp', 
    image: 'https://cdn-icons-png.flaticon.com/512/733/733585.png', 
    selected: false 
  },
  { 
    id: 11, 
    name: 'Hike Messenger', 
    image: 'https://cdn-icons-png.flaticon.com/512/1752/1752757.png', 
    selected: false 
  },
  { 
    id: 12, 
    name: 'Flipkart Shopping', 
    image: 'https://cdn-icons-png.flaticon.com/512/5968/5968204.png', 
    selected: false 
  },
  { 
    id: 13, 
    name: 'Jabong Fashion', 
    image: 'https://cdn-icons-png.flaticon.com/512/3820/3820331.png', 
    selected: false 
  },
  { 
    id: 14, 
    name: 'Instagram', 
    image: 'https://cdn-icons-png.flaticon.com/512/174/174855.png', 
    selected: false 
  },
  { 
    id: 15, 
    name: 'Lime Road Fashion', 
    image: 'https://cdn-icons-png.flaticon.com/512/3081/3081559.png', 
    selected: false 
  },
]);
  const [waterPoints, setWaterPoints] = useState<WaterPoints>({
    balance: 1211,
    cardNo: ''
  });
  const location = useLocation();
  
 const rewards: Reward[] = [
  { id: 1, image: Medal, name: 'Medal', points: 201 },
  { id: 2, image: goldMedal, name: 'Gold Medal', points: 3000 },
  { id: 3, image: silverMedal, name: 'Silver Medal', points: 2000 },
  { id: 4, image: bronzeMedal, name: 'Bronze Medal', points: 999 },
  { id: 5, image: bronzeMedal, name: 'Rr', points: 10 },
];

  const renderSoftRewards = () => (
    <div className="w-full max-w-7xl mx-auto">
      {/* Show success message if purchase is successful */}
      {purchaseSuccess && selectedReward && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-green-700">
              Soft Reward Purchased Successfully!
            </h2>
            <button 
              onClick={() => setPurchaseSuccess(false)}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">Close</span>
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="mt-4 flex items-center space-x-4">
            <img 
              src={selectedReward.image} 
              alt={selectedReward.name} 
              className="h-16 w-16 object-contain"
            />
            <div>
              <p className="text-sm text-gray-600">
                Reward Name: <span className="font-medium">{selectedReward.name}</span>
              </p>
              <p className="text-sm text-gray-600">
                Points Used: <span className="font-medium">{selectedReward.points}</span>
              </p>
              <p className="text-sm text-gray-600">
                Purchase Date: <span className="font-medium">{new Date().toLocaleString()}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header with breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Purchase Soft Rewards</h1>
        <div className="flex items-center space-x-2">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
          <span className="text-gray-500">/</span>
          <Link to="/points" className="text-sm text-blue-600 hover:text-blue-800">Points</Link>
          <span className="text-gray-500">/</span>
          <span className="text-sm text-gray-500">Soft Rewards</span>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white shadow-sm rounded-lg p-6">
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sr. No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reward Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reward Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reward Points</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Purchase Points</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rewards
                .filter(reward => reward.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((reward) => (
                  <tr key={reward.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reward.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img src={reward.image} alt={reward.name} className="h-12 w-12" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reward.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reward.points}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handlePurchase(reward.id)}
                        className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
                      >
                        Purchase
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`
  fixed top-4 right-4 transition-all duration-300 transform
  ${purchaseSuccess ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
`}>
  {/* Success message content */}
</div>
    </div>
  );

  const handlePurchase = (rewardId: number) => {
  const reward = rewards.find(r => r.id === rewardId);
  if (reward) {
    setSelectedReward(reward);
    setPurchaseSuccess(true);
  }
};

  const renderSelfMotivation = () => (
    <div className="w-full max-w-7xl mx-auto">
      {/* Show success message if items are selected and submitted */}
      {motivationSuccess && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-green-700">
              {totalPoints} Points are added Successfully
            </h2>
            <button 
              onClick={() => setMotivationSuccess(false)}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">Close</span>
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Header with breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Self Motivation Points</h1>
        <div className="flex items-center space-x-2">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
          <span className="text-gray-500">/</span>
          <Link to="/points" className="text-sm text-blue-600 hover:text-blue-800">Points</Link>
          <span className="text-gray-500">/</span>
          <span className="text-sm text-gray-500">Self Motivation Points</span>
        </div>
      </div>

      {/* Done button - Moved above the grid */}
      <div className="mb-6 flex justify-end">
        <button
          onClick={handleMotivationSubmit}
          className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600"
        >
          Done
        </button>
      </div>

      {/* Grid of motivation items */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {motivationItems.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm">
            <div className="aspect-w-1 aspect-h-1 relative">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-32 object-contain"
              />
              <label className="absolute bottom-2 right-2">
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => handleMotivationSelect(item.id)}
                  className="h-5 w-5 text-blue-600 rounded"
                />
              </label>
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900 text-center">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );

  const handleMotivationSelect = (id: number) => {
    setMotivationItems(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const handleMotivationSubmit = () => {
    const selectedItems = motivationItems.filter(item => item.selected);
    if (selectedItems.length > 0) {
      const points = selectedItems.length * 10; // 10 points per item
      setTotalPoints(points);
      setMotivationSuccess(true);
      
      // Reset all selections after submission
      setMotivationItems(prev => prev.map(item => ({
        ...item,
        selected: false
      })));
    }
  };

  const renderPurchasePoints = () => (
    <div className="w-full max-w-7xl mx-auto">
      {/* Header with breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Purchase Water Points</h1>
        <div className="flex items-center space-x-2">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
          <span className="text-gray-500">/</span>
          <Link to="/points" className="text-sm text-blue-600 hover:text-blue-800">Points</Link>
          <span className="text-gray-500">/</span>
          <span className="text-sm text-gray-500">Purchase Water Points</span>
        </div>
      </div>

      {/* Purchase Water Points Card with gradient background */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <div className="p-4 rounded-lg" style={{ backgroundImage: 'linear-gradient(135deg, #93a5cf 10%, #e4efe9 100%)' }}>
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Purchase Water Points:</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">Balance Water Points:</span>
              <span className="text-lg font-semibold text-gray-900">{waterPoints.balance}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <label className="font-medium text-gray-900">Card No:</label>
              <input
                type="text"
                value={waterPoints.cardNo}
                onChange={(e) => setWaterPoints({...waterPoints, cardNo: e.target.value})}
                placeholder="Enter Card No"
                className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              />
              <button 
                onClick={handleSearch}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-md hover:from-green-600 hover:to-green-700 transition-all duration-200"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const handleSearch = () => {
    // Implement your search logic here
    console.log('Searching for card:', waterPoints.cardNo);
  };

  // Add these new state variables after your existing state declarations
const [sharePointsData, setSharePointsData] = useState<SharePointsData>({
  selectedStudent: null,
  reason: '',
  pointsType: '',
  points: ''
});
const [shareSuccess, setShareSuccess] = useState(false);

// Sample student data (you can replace this with API call later)
const students: Student[] = [
  {
    id: '1',
    studentId: '9009543321',
    name: 'Vaniki J Lohani',
    email: 'adegov@aicte-india.org',
    phone: '9009543321',
    friendshipPoints: 150
  },
  {
    id: '2',
    studentId: '9953355569',
    name: 'Dheeraj',
    email: 'dheeraj@example.com',
    phone: '9953355569',
    friendshipPoints: 120
  },
  {
    id: '3',
    studentId: '111141',
    name: 'Pranali Dalvi',
    email: 'pranali@example.com',
    phone: '111141',
    friendshipPoints: 100
  },
  {
    id: '4',
    studentId: '111144',
    name: 'Shraddha Tamgadge',
    email: 'shraddha@example.com',
    phone: '111144',
    friendshipPoints: 90
  },
  {
    id: '5',
    studentId: '111145',
    name: 'Sayali Balakwade',
    email: 'sayali@example.com',
    phone: '111145',
    friendshipPoints: 85
  },
  {
    id: '6',
    studentId: '111146',
    name: 'Kunal Waghmare',
    email: 'kunal@example.com',
    phone: '111146',
    friendshipPoints: 80
  },
  {
    id: '7',
    studentId: '111147',
    name: 'Priyanka Gole',
    email: 'priyanka@example.com',
    phone: '111147',
    friendshipPoints: 75
  },
  {
    id: '8',
    studentId: '111148',
    name: 'Yogesh Sonawane',
    email: 'yogesh@example.com',
    phone: '111148',
    friendshipPoints: 70
  }
];

const reasonOptions = [
  'Good',
  'supportive',
  'Smart Cookie Implementation',
  'CJN Implementation'
];

const pointsTypeOptions = [
  'Yellow Points',
  'Achievement Points',
  'Bonus Points',
  'Gift Points',
  'Green Points'
];

// Add these handler functions
const handleShareClick = (student: Student) => {
  setSharePointsData({
    ...sharePointsData,
    selectedStudent: student
  });
};

const handleShareSubmit = () => {
  if (sharePointsData.selectedStudent && sharePointsData.reason && sharePointsData.pointsType && sharePointsData.points) {
    setShareSuccess(true);
    // Reset form
    setSharePointsData({
      selectedStudent: null,
      reason: '',
      pointsType: '',
      points: ''
    });
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShareSuccess(false);
    }, 3000);
  }
};

// Add these render functions before your existing render functions
const renderSharePointsList = () => (
  <div className="w-full max-w-7xl mx-auto">
    {/* Success Message */}
    {shareSuccess && (
      <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
        <h2 className="text-xl font-semibold text-green-700">
          Points Shared Successfully!
        </h2>
      </div>
    )}

    {/* Header with breadcrumb */}
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-semibold text-gray-900">Share Points</h1>
      <div className="flex items-center space-x-2">
        <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
        <span className="text-gray-500">/</span>
        <Link to="/points" className="text-sm text-blue-600 hover:text-blue-800">Points</Link>
        <span className="text-gray-500">/</span>
        <span className="text-sm text-gray-500">Share Points</span>
      </div>
    </div>

    {/* Controls */}
    <div className="bg-white shadow-sm rounded-lg p-6">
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Share</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students
              .filter(student => student.name.toLowerCase().includes(searchTerm.toLowerCase()))
              .slice(0, parseInt(entriesPerPage))
              .map((student, index) => (
                <tr key={student.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                      <svg className="h-6 w-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.studentId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleShareClick(student)}
                      className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
                    >
                      Share
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const renderSharePointsForm = () => (
  <div className="w-full max-w-7xl mx-auto">
    {/* Header with breadcrumb */}
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-semibold text-gray-900">Share Points</h1>
      <div className="flex items-center space-x-2">
        <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
        <span className="text-gray-500">/</span>
        <Link to="/points" className="text-sm text-blue-600 hover:text-blue-800">Points</Link>
        <span className="text-gray-500">/</span>
        <span className="text-sm text-gray-500">Share Points</span>
      </div>
    </div>

    {/* Student Header */}
    {sharePointsData.selectedStudent && (
      <div className="bg-orange-400 text-white p-4 rounded-t-lg mb-0">
        <h2 className="text-xl font-semibold">{sharePointsData.selectedStudent.name}</h2>
      </div>
    )}

    {/* Form */}
    <div className="bg-white shadow-sm rounded-b-lg p-6">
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
            <span className="text-gray-900">{sharePointsData.selectedStudent?.name}</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium text-gray-700 w-20">Phone:</span>
            <span className="text-gray-900">{sharePointsData.selectedStudent?.phone}</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center">
            <span className="font-medium text-gray-700 w-32">Email:</span>
            <span className="text-gray-900">{sharePointsData.selectedStudent?.email}</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium text-gray-700 w-32">Friendship Points:</span>
            <span className="text-gray-900">{sharePointsData.selectedStudent?.friendshipPoints}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Reason:<span className="text-red-500">*</span>
          </label>
          <select
            value={sharePointsData.reason}
            onChange={(e) => setSharePointsData({...sharePointsData, reason: e.target.value})}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select Reason</option>
            {reasonOptions.map((reason) => (
              <option key={reason} value={reason}>{reason}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Points:<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={sharePointsData.points}
            onChange={(e) => setSharePointsData({...sharePointsData, points: e.target.value})}
            placeholder="Share Points"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Points Type:<span className="text-red-500">*</span>
        </label>
        <select
          value={sharePointsData.pointsType}
          onChange={(e) => setSharePointsData({...sharePointsData, pointsType: e.target.value})}
          className="w-full md:w-1/2 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select Option</option>
          {pointsTypeOptions.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handleShareSubmit}
          className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600"
        >
          Share
        </button>
        <button
          onClick={() => setSharePointsData({...sharePointsData, selectedStudent: null})}
          className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
);

// Update your main return statement to include the share points logic
return (
  <DashboardPage>
    <div className="p-6 w-full">
      {location.pathname === '/points/soft-rewards' ? renderSoftRewards() :
       location.pathname === '/points/self-motivation' ? renderSelfMotivation() :
       location.pathname === '/points/purchase-points' ? renderPurchasePoints() :
       location.pathname === '/points/share-points' ? (
         sharePointsData.selectedStudent ? renderSharePointsForm() : renderSharePointsList()
       ) :
       (
        <div className="w-full max-w-7xl mx-auto space-y-6">
          {/* Header with breadcrumb */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Points Management</h1>
            <div className="flex items-center space-x-2">
              <Link to="/" className="text-sm text-blue-600 hover:text-blue-800">Home</Link>
              <span className="text-gray-500">/</span>
              <span className="text-sm text-gray-500">Points</span>
            </div>
          </div>

          {/* Points Summary */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Points Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">500</div>
                <div className="text-sm text-gray-600">Total Points</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">100</div>
                <div className="text-sm text-gray-600">Available Points</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-600">50</div>
                <div className="text-sm text-gray-600">Redeemed Points</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">25</div>
                <div className="text-sm text-gray-600">Shared Points</div>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-pink-600">10</div>
                <div className="text-sm text-gray-600">Pending Points</div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link 
                to="/points/share-points"
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center"
              >
                <div className="text-primary-600 font-medium">Share Points</div>
              </Link>
              <Link 
                to="/points/thanq-points"
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center"
              >
                <div className="text-primary-600 font-medium">ThanQ Points</div>
              </Link>
              <Link 
                to="/points/purchase-points"
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center"
              >
                <div className="text-primary-600 font-medium">Purchase Points</div>
              </Link>
              <Link 
                to="/points/soft-rewards"
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center"
              >
                <div className="text-primary-600 font-medium">Soft Rewards</div>
              </Link>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Transactions</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Points</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2025-06-13</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Earned</td>
                    <td className="px-6 py-4 text-sm text-gray-900">Assignment Completion</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">+50</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        Completed
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  </DashboardPage>
  );
};

export default PointsPage;