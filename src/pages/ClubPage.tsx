import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { DashboardPage } from './DashboardPage';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { TeacherList } from '../components/TeacherList';

interface ClubFormData {
  clubCategory: string;
  standardClub: string;
  schoolClubName: string;
  presidentId: string;
  presidentName: string;
  presidentPhone: string;
  presidentEmail: string;
  mentorId: string;
  mentorName: string;
  mentorPhone: string;
  mentorEmail: string;
  clubImage: File | null;
  clubDescription: string;
  clubBudget: string;
  clubStatus: 'active' | 'inactive';
  clubSponsorId: string;
  clubSponsorName: string;
}

interface SearchOptions {
  studentSearch: 'PRN Number' | 'Email' | 'Name' | 'Member ID';
  mentorSearch: 'Email' | 'Teacher Mentor ID' | 'Name';
}

interface ClubData {
  srNo: number;
  clubImage: string;
  clubStandredName: string;
  clubName: string;
  clubDescription: string;
}

interface EventFormData {
  eventName: string;
  eventLocation: string;
  eventCategory: string;
  clubName: string;
  eventDescription: string;
  eventImage: File | null;
  eventStartTime: string;
  eventEndTime: string;
  eventAttendance: string;
  eventTargetAudience: string;
  eventExpectedAudience: string;
  eventStatus: 'active' | 'inactive';
}

interface EventCategory {
  id: number;
  name: string;
}

interface Club {
  id: number;
  name: string;
}

interface EventData {
  srNo: number;
  eventImage: string;
  eventNameId: string;
  eventDescription: string;
  clubId: number;
  clubName: string;
  imageUrl?: string;
}

export const ClubPage: React.FC = () => {
  const location = useLocation();
  // States for Join Club page
  const [selectedCategory, setSelectedCategory] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<ClubFormData>({
    clubCategory: '',
    standardClub: '',
    schoolClubName: '',
    presidentId: '',
    presidentName: '',
    presidentPhone: '',
    presidentEmail: '',
    mentorId: '',
    mentorName: '',
    mentorPhone: '',
    mentorEmail: '',
    clubImage: null,
    clubDescription: '',
    clubBudget: '',
    clubStatus: 'active',
    clubSponsorId: '',
    clubSponsorName: ''
  });

  const [searchBy, setSearchBy] = useState<SearchOptions>({
    studentSearch: 'Name',
    mentorSearch: 'Email'
  });

  const [selectedClub, setSelectedClub] = useState<ClubData | null>(null);
  const [showTeacherList, setShowTeacherList] = useState(false);
  const [selectedClubForTeachers, setSelectedClubForTeachers] = useState<ClubData | null>(null);
  const [isTeacherListOpen, setIsTeacherListOpen] = useState(false);
  const [selectedClubId, setSelectedClubId] = useState<string>('');

  const [eventForm, setEventForm] = useState<EventFormData>({
    eventName: '',
    eventLocation: '',
    eventCategory: '',
    clubName: '',
    eventDescription: '',
    eventImage: null,
    eventStartTime: '',
    eventEndTime: '',
    eventAttendance: '',
    eventTargetAudience: '',
    eventExpectedAudience: '',
    eventStatus: 'active'
  });

  const [eventCategories] = useState<EventCategory[]>(
    [
      { id: 1, name: 'Academic' },
      { id: 2, name: 'Cultural' },
      { id: 3, name: 'Sports' },
      { id: 4, name: 'Technical' },
      { id: 5, name: 'Social' }
    ]
  );

  const [clubs] = useState<Club[]>(
    [
      { id: 1, name: 'Coding Club' },
      { id: 2, name: 'Dance Club' },
      { id: 3, name: 'Music Club' },
      { id: 4, name: 'Sports Club' },
      { id: 5, name: 'Art Club' }
    ]
  );

  // Sample data
  const clubsData: ClubData[] = [
    {
      srNo: 1,
      clubImage: "/path/to/image",
      clubStandredName: "Sport",
      clubName: "pawan singh",
      clubDescription: "Sports"
    },
    {
      srNo: 2,
      clubImage: "/path/to/image",
      clubStandredName: "Singing    ",
      clubName: "pawankumar",
      clubDescription: "singer"
    },
    // ... add other sample data
  ];

  const [eventsData] = useState<EventData[]>(
    [
      {
        srNo: 1,
        eventImage: "/path/to/image",
        eventNameId: "Cricket Match/28",
        eventDescription: "it playing in to team",
        clubId: 1,
        clubName: "cricket match"
      },
      // Add more event data as needed
    ]
  );

  const [eventCategory, setEventCategory] = useState('');
  const [eventEntriesPerPage, setEventEntriesPerPage] = useState('10');
  const [eventSearchTerm, setEventSearchTerm] = useState('');
  const [uploadingImage, setUploadingImage] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your API call here
  };

  const handleEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Simulate API call - replace with your actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Event added successfully!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Reset form after successful submission
      setEventForm({
        eventName: '',
        eventLocation: '',
        eventCategory: '',
        clubName: '',
        eventDescription: '',
        eventImage: null,
        eventStartTime: '',
        eventEndTime: '',
        eventAttendance: '',
        eventTargetAudience: '',
        eventExpectedAudience: '',
        eventStatus: 'active'
      });
    } catch (error) {
      toast.error('Failed to add event. Please try again.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setEventForm(prev => ({ ...prev, eventImage: e.target.files![0] }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, clubImage: e.target.files![0] }));
    }
  };

  const handleImageUpload = async (eventId: number) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        setUploadingImage(eventId);
        const imageUrl = await uploadEventImage(file); // Changed function name here
        
        // Update the event with the new image URL
        const updatedEvents = eventsData.map(event => 
          event.srNo === eventId 
            ? { ...event, eventImage: imageUrl }
            : event
        );
        setEventsData(updatedEvents);
        
        toast.success('Event image uploaded successfully!');
      } catch (error) {
        toast.error('Failed to upload image');
      } finally {
        setUploadingImage(null);
      }
    };

    input.click();
  };

  const handleDisplayImage = (imageUrl: string) => {
    window.open(imageUrl, '_blank');
  };

  const renderStudentSearchOptions = () => (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-600">Search By:</label>
      <div className="flex space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="studentSearch"
            value="PRN Number"
            checked={searchBy.studentSearch === 'PRN Number'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              studentSearch: e.target.value as SearchOptions['studentSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>PRN Number</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="studentSearch"
            value="Email"
            checked={searchBy.studentSearch === 'Email'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              studentSearch: e.target.value as SearchOptions['studentSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>Email</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="studentSearch"
            value="Name"
            checked={searchBy.studentSearch === 'Name'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              studentSearch: e.target.value as SearchOptions['studentSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>Name</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="studentSearch"
            value="Member ID"
            checked={searchBy.studentSearch === 'Member ID'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              studentSearch: e.target.value as SearchOptions['studentSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>Member ID</span>
        </label>
      </div>
    </div>
  );

  const renderMentorSearchOptions = () => (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-600">Search By:</label>
      <div className="flex space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="mentorSearch"
            value="Email"
            checked={searchBy.mentorSearch === 'Email'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              mentorSearch: e.target.value as SearchOptions['mentorSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>Email</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="mentorSearch"
            value="Teacher Mentor ID"
            checked={searchBy.mentorSearch === 'Teacher Mentor ID'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              mentorSearch: e.target.value as SearchOptions['mentorSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>Teacher Mentor ID</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="mentorSearch"
            value="Name"
            checked={searchBy.mentorSearch === 'Name'}
            onChange={(e) => setSearchBy(prev => ({
              ...prev,
              mentorSearch: e.target.value as SearchOptions['mentorSearch']
            }))}
            className="form-radio text-primary-600"
          />
          <span>Name</span>
        </label>
      </div>
    </div>
  );

  const renderAddClubForm = () => (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-purple-600 mb-6">Add Club</h1>

      <div className="space-y-6">
        {/* Club Category Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium border-b pb-2">Club Category Details</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-col">
              <label className="text-gray-600 mb-1">
                Select Club Category<span className="text-red-500">*</span>
              </label>
              <select 
                name="clubCategory"
                value={formData.clubCategory}
                onChange={handleInputChange}
                className="border rounded-md p-2"
                required
              >
                <option value="">Select Club Category</option>
                {/* Add your club categories here */}
              </select>
            </div>
            
            <div className="flex flex-col">
              <label className="text-gray-600 mb-1">
                Select Standard Club<span className="text-red-500">*</span>
              </label>
              <select
                name="standardClub"
                value={formData.standardClub}
                onChange={handleInputChange}
                className="border rounded-md p-2"
                required
              >
                <option value="">Select Standard Club Name</option>
                {/* Add your standard club options here */}
              </select>
            </div>
          </div>
        </div>

        {/* Club Name Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium border-b pb-2">Club Name Details</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-col">
              <label className="text-gray-600 mb-1">
                Add School Club Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="schoolClubName"
                value={formData.schoolClubName}
                onChange={handleInputChange}
                className="border rounded-md p-2"
                required
                placeholder="Enter school club name"
              />
            </div>
          </div>
        </div>

        {/* Club Information */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium border-b pb-2">Club Information</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-col">
              <label className="text-gray-600 mb-1">Club Image</label>
              <input
                type="file"
                onChange={handleFileChange}
                className="border rounded-md p-2"
                accept="image/*"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-600 mb-1">
                Club Description<span className="text-red-500">*</span>
              </label>
              <textarea
                name="clubDescription"
                value={formData.clubDescription}
                onChange={handleInputChange}
                className="border rounded-md p-2"
                required
                rows={4}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-600 mb-1">Club Budget</label>
              <input
                type="text"
                name="clubBudget"
                value={formData.clubBudget}
                onChange={handleInputChange}
                className="border rounded-md p-2"
              />
            </div>
          </div>
        </div>

        {/* Club President Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Club President Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="presidentId"
              placeholder="Club President Student ID"
              value={formData.presidentId}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
            <input
              type="text"
              name="presidentName"
              placeholder="Club President Student Name"
              value={formData.presidentName}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
            <input
              type="text"
              name="presidentPhone"
              placeholder="Club President Student Phone"
              value={formData.presidentPhone}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
            <input
              type="text"
              name="presidentEmail"
              placeholder="Club President Student Email"
              value={formData.presidentEmail}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
          </div>
        </div>

        {/* Club Mentor Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Club Mentor Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="mentorId"
              placeholder="Club Mentor ID"
              value={formData.mentorId}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
            <input
              type="text"
              name="mentorName"
              placeholder="Club Mentor Teacher Name"
              value={formData.mentorName}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
            <input
              type="text"
              name="mentorPhone"
              placeholder="Club Mentor Teacher Phone"
              value={formData.mentorPhone}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
            <input
              type="text"
              name="mentorEmail"
              placeholder="Club Mentor Teacher Email"
              value={formData.mentorEmail}
              onChange={handleInputChange}
              className="border rounded-md p-2"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600"
          >
            Create
          </button>
          <button
            type="button"
            className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600"
          >
            Back
          </button>
        </div>
      </div>
    </form>
  );

  const renderJoinClubPage = () => (
    <div className="p-6 bg-white rounded-lg shadow">
      {/* Header with breadcrumb */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Student Join Club</h1>
        <div className="flex items-center gap-2 text-sm">
          <a href="/" className="text-blue-500 hover:underline">Home</a>
          <span>/</span>
          <span className="text-gray-500">Student Join Club</span>
        </div>
      </div>

      {/* Club Category Selection */}
      <div className="mb-6 flex items-center gap-4">
        <label className="text-gray-600">Choose Club Category:</label>
        <select 
          className="border rounded px-3 py-2"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">please select category</option>
          <option value="smartcookie">Smart cookie</option>
          <option value="cjn">CJN</option>
          <option value="sports">Sports</option>
          <option value="singing">Singing</option>
        </select>
        <button className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">
          Submit
        </button>
      </div>

      {/* Table Controls */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span>Show</span>
          <select 
            className="border rounded px-2 py-1"
            value={entriesPerPage}
            onChange={(e) => setEntriesPerPage(e.target.value)}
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
            className="border rounded px-3 py-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Clubs Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="border p-3 text-left">Sr.No.</th>
              <th className="border p-3 text-left">Club Image</th>
              <th className="border p-3 text-left">Club Standred Name</th>
              <th className="border p-3 text-left">Club Name</th>
              <th className="border p-3 text-left">Club Description</th>
              <th className="border p-3 text-left">Join Club</th>
              <th className="border p-3 text-left">Club Member List</th>
            </tr>
          </thead>
          <tbody>
            {clubsData.map((club) => (
              <tr key={club.srNo} className="border-b hover:bg-gray-50">
                <td className="border p-3">{club.srNo}</td>
                <td className="border p-3">
                  <img 
                    src={club.clubImage} 
                    alt={club.clubName} 
                    className="w-12 h-12 object-cover"
                  />
                </td>
                <td className="border p-3">{club.clubStandredName}</td>
                <td className="border p-3">{club.clubName}</td>
                <td className="border p-3">{club.clubDescription}</td>
                <td className="border p-3">
                  <button 
                    onClick={() => setSelectedClub(club)}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                  >
                    Join This Club
                  </button>
                </td>
                <td className="border p-3">
                  <div className="space-y-2">
                    <button className="w-full bg-blue-100 text-blue-800 px-3 py-1 rounded hover:bg-blue-200">
                      Teacher List
                    </button>
                    <button className="w-full bg-blue-100 text-blue-800 px-3 py-1 rounded hover:bg-blue-200">
                      Student List
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedClub && (
        <JoinClubForm 
          club={selectedClub} 
          onClose={() => setSelectedClub(null)} 
        />
      )}
      {showTeacherList && selectedClubForTeachers && (
        <TeacherList 
          clubData={selectedClubForTeachers}
          onClose={() => {
            setShowTeacherList(false);
            setSelectedClubForTeachers(null);
          }}
        />
      )}
    </div>
  );

  const renderMyClubPage = () => (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Student Club Details</h1>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 flex justify-between items-center">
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

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-3 text-left border">Sr.No.</th>
                <th className="p-3 text-left border">Club Image</th>
                <th className="p-3 text-left border">Club Standred Name</th>
                <th className="p-3 text-left border">Club Name</th>
                <th className="p-3 text-left border">President Name</th>
                <th className="p-3 text-left border">Club Member List</th>
              </tr>
            </thead>
            <tbody>
              {clubsData.map((club) => (
                <tr key={club.srNo} className="border-b hover:bg-gray-50">
                  <td className="border p-3">{club.srNo}</td>
                  <td className="border p-3">
                    <img 
                      src={club.clubImage} 
                      alt={club.clubName}
                      className="w-12 h-12 object-cover"
                    />
                  </td>
                  <td className="border p-3">{club.clubStandredName}</td>
                  <td className="border p-3">{club.clubName}</td>
                  <td className="border p-3">{club.presidentName}</td>
                  <td className="border p-3">
                    <div className="space-y-2">
                      <button 
                        onClick={() => {
                          setSelectedClubId(club.srNo.toString());
                          setShowTeacherList(true);
                        }}
                        className="w-full bg-blue-100 text-blue-800 px-3 py-1 rounded hover:bg-blue-200"
                      >
                        Teacher List
                      </button>
                      <button className="w-full bg-blue-100 text-blue-800 px-3 py-1 rounded hover:bg-blue-200">
                        Student List
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 flex justify-between items-center">
          <div>Showing 1 to 5 of 5 entries</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded">Previous</button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded">1</button>
            <button className="px-3 py-1 border rounded">Next</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAddEventForm = () => (
    <div className="p-6 bg-white rounded-lg shadow">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Student Add Event</h1>
        <div className="flex items-center gap-2">
          <a href="/" className="text-blue-500 hover:underline">Home</a>
          <span>/</span>
          <span className="text-gray-500">Student Add Event</span>
        </div>
      </div>

      <form onSubmit={handleEventSubmit} className="max-w-2xl mx-auto space-y-6">
        <h2 className="text-xl text-purple-600 text-center mb-6">Add Event</h2>

        <div className="grid gap-6">
          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Name:<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={eventForm.eventName}
              onChange={e => setEventForm(prev => ({ ...prev, eventName: e.target.value }))}
              className="flex-1 border rounded-md p-2"
              required
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Location:
            </label>
            <input
              type="text"
              value={eventForm.eventLocation}
              onChange={e => setEventForm(prev => ({ ...prev, eventLocation: e.target.value }))}
              className="flex-1 border rounded-md p-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Category:<span className="text-red-500">*</span>
            </label>
            <select
              value={eventForm.eventCategory}
              onChange={e => setEventForm(prev => ({ ...prev, eventCategory: e.target.value }))}
              className="flex-1 border rounded-md p-2"
              required
            >
              <option value="">Select Event Category</option>
              {eventCategories.map(category => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Club Name:<span className="text-red-500">*</span>
            </label>
            <select
              value={eventForm.clubName}
              onChange={e => setEventForm(prev => ({ ...prev, clubName: e.target.value }))}
              className="flex-1 border rounded-md p-2"
              required
            >
              <option value="">Select Club Name</option>
              {clubs.map(club => (
                <option key={club.id} value={club.name}>
                  {club.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Image:<span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              onChange={handleImageChange}
              className="flex-1"
              required
              accept="image/*"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Start Time:<span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              value={eventForm.eventStartTime}
              onChange={e => setEventForm(prev => ({ ...prev, eventStartTime: e.target.value }))}
              className="flex-1 border rounded-md p-2"
              required
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event End Time:<span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              value={eventForm.eventEndTime}
              onChange={e => setEventForm(prev => ({ ...prev, eventEndTime: e.target.value }))}
              className="flex-1 border rounded-md p-2"
              required
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Attendance:
            </label>
            <input
              type="text"
              value={eventForm.eventAttendance}
              onChange={e => setEventForm(prev => ({ ...prev, eventAttendance: e.target.value }))}
              className="flex-1 border rounded-md p-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Target Audience:
            </label>
            <input
              type="text"
              value={eventForm.eventTargetAudience}
              onChange={e => setEventForm(prev => ({ ...prev, eventTargetAudience: e.target.value }))}
              className="flex-1 border rounded-md p-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-1/3 text-right text-gray-600">
              Event Status:<span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={eventForm.eventStatus === 'active'}
                  onChange={() => setEventForm(prev => ({ ...prev, eventStatus: 'active' }))
                  }
                  name="eventStatus"
                />
                Active
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={eventForm.eventStatus === 'inactive'}
                  onChange={() => setEventForm(prev => ({ ...prev, eventStatus: 'inactive' }))
                  }
                  name="eventStatus"
                />
                In Active
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
          >
            Add
          </button>
          <button
            type="button"
            className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
          >
            Back
          </button>
        </div>
      </form>
    </div>
  );

  const renderEventDashboard = () => (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Event Dashboard</h1>
        <div className="flex items-center gap-2">
          <a href="/" className="text-blue-500 hover:underline">Home</a>
          <span>/</span>
          <span className="text-gray-500">Student Join Event</span>
        </div>
      </div>

      <div className="mb-6 flex items-center gap-4">
        <label>Choose Event Category:</label>
        <select 
          className="border rounded px-3 py-1"
          value={eventCategory}
          onChange={(e) => setEventCategory(e.target.value)}
        >
          <option value="">please select category</option>
          <option value="sports">Sports</option>
          <option value="cultural">Cultural</option>
          <option value="academic">Academic</option>
        </select>
        <button className="bg-gray-200 px-4 py-1 rounded hover:bg-gray-300">
          Submit
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span>Show</span>
            <select
              className="border rounded"
              value={eventEntriesPerPage}
              onChange={(e) => setEventEntriesPerPage(e.target.value)}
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
              className="border rounded px-3 py-1"
              value={eventSearchTerm}
              onChange={(e) => setEventSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-3 text-left border">Sr.No.</th>
                <th className="p-3 text-left border">Event Image</th>
                <th className="p-3 text-left border">Event Name/ Event Id</th>
                <th className="p-3 text-left border">Event Description</th>
                <th className="p-3 text-left border">Club ID</th>
                <th className="p-3 text-left border">Club Name</th>
                <th className="p-3 text-left border">Display Event Notice Board</th>
              </tr>
            </thead>
            <tbody>
              {eventsData.map((event) => (
                <tr key={event.srNo} className="border-b hover:bg-gray-50">
                  <td className="border p-3">{event.srNo}</td>
                  <td className="border p-3">
                    <img 
                      src={event.eventImage} 
                      alt={event.eventNameId}
                      className="w-12 h-12 object-cover"
                    />
                  </td>
                  <td className="border p-3">{event.eventNameId}</td>
                  <td className="border p-3">{event.eventDescription}</td>
                  <td className="border p-3">{event.clubId}</td>
                  <td className="border p-3">{event.clubName}</td>
                  <td className="border p-3">
                    <div className="space-y-2">
                      <button
                        onClick={() => handleImageUpload(event.srNo)}
                        className="w-full bg-blue-100 text-blue-800 px-3 py-1 rounded hover:bg-blue-200 disabled:opacity-50"
                        disabled={uploadingImage === event.srNo}
                      >
                        {uploadingImage === event.srNo ? 'Uploading...' : 'Add Event Image'}
                      </button>
                      {event.eventImage && (
                        <button
                          onClick={() => handleDisplayImage(event.eventImage)}
                          className="w-full bg-blue-100 text-blue-800 px-3 py-1 rounded hover:bg-blue-200"
                        >
                          Display Event Image
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const getPageContent = () => {
    switch (location.pathname) {
      case '/club/add':
        return renderAddClubForm();
      case '/club/join':
        return renderJoinClubPage();
      case '/club/my-club':
        return renderMyClubPage();
      case '/club/add-event':
        return renderAddEventForm();
      case '/club/event':
        return renderEventDashboard();
      default:
        return <div>Select a club option</div>;
    }
  };

  const handleTeacherListClick = (clubId: string) => {
    setSelectedClubId(clubId);
    setIsTeacherListOpen(true);
  };

  return (
    <DashboardPage>
      {getPageContent()}
      {isTeacherListOpen && (
        <TeacherList
          clubId={selectedClubId}
          onClose={() => {
            setIsTeacherListOpen(false);
            setSelectedClubId('');
          }}
        />
      )}
      <ToastContainer />
    </DashboardPage>
  );
};

interface JoinClubFormData {
  clubId: string;
  clubName: string;
  clubSchoolName: string;
  clubDescription: string;
  role: 'member' | 'president';
}

const JoinClubForm: React.FC<{ club: ClubData; onClose: () => void }> = ({ club, onClose }) => {
  const [formData, setFormData] = useState<JoinClubFormData>({
    clubId: club.srNo.toString(),
    clubName: club.clubStandredName,
    clubSchoolName: club.clubName,
    clubDescription: club.clubDescription,
    role: 'member'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call - replace with your actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Successfully joined the club!', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      
    onClose();
} catch (error) {
  toast.error('Failed to join club'); // Added complete error message with closing quote
} finally {
  setIsSubmitting(false);
}
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">My College Clubs</h2>
          <div className="flex items-center gap-2">
            <a href="/" className="text-blue-500 hover:underline">Home</a>
            <span>/</span>
            <span className="text-gray-500">Student Join</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4">
            <div>
              <label className="block text-gray-600 mb-1">Club Id :</label>
              <input
                type="text"
                value={formData.clubId}
                readOnly
                className="w-full border rounded-md p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Club Name :</label>
              <input
                type="text"
                value={formData.clubName}
                readOnly
                className="w-full border rounded-md p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Club School Name :</label>
              <input
                type="text"
                value={formData.clubSchoolName}
                readOnly
                className="w-full border rounded-md p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Club Description :</label>
              <input
                type="text"
                value={formData.clubDescription}
                readOnly
                className="w-full border rounded-md p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as 'member' | 'president' }))
                }
                className="w-full border rounded-md p-2"
              >
                <option value="member">member</option>
                <option value="president">president</option>
              </select>
            </div>
          </div>

          <div className="flex justify-start mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 
                ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Joining...' : 'Join'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};



export const uploadEventImage = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch('YOUR_UPLOAD_API_ENDPOINT', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    return data.imageUrl;
  } catch (error) {
    throw new Error('Failed to upload file');
  }
};