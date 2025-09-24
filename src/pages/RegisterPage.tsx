import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userType: '',
    fullName: '',
    email: '',
    mobile: '',
    state: '',
    city: '',
    schoolId: '',
    collegeName: '',
    otherCollegeName: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    navigate('/login');
  };

  const handleSearch = () => {
    // Handle school/college search
    console.log('Searching for schools/colleges in:', formData.city);
  };

  const handleValidate = () => {
    // Handle school ID validation
    console.log('Validating school ID:', formData.schoolId);
  };

  const collegeOptions = [
    "MIT World Peace University",
    "Symbiosis Institute of Technology",
    "College of Engineering, Pune",
    "Vishwakarma Institute of Technology",
    "AISSMS College of Engineering",
    "Sinhgad College of Engineering",
    "Bharati Vidyapeeth University",
    "Dr. D.Y. Patil Institute of Technology",
    "JSPM's Imperial College of Engineering",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6">
            <h2 className="text-xl text-[#31708f] font-normal mb-6 pb-2 border-b border-gray-200">
              Express Registration
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  User Type<span className="text-red-500">*</span>
                </label>
                <select
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                >
                  <option value="">Select</option>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Administrator</option>
                  <option value="sponsor">Sponsor</option>
                  <option value="parent">Parent</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Full Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Email Address<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email ID"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Mobile Number<span className="text-red-500">*</span>
                </label>
                <div className="flex">
                  <select
                    className="w-20 px-2 py-2 border border-gray-300 rounded-l bg-white focus:outline-none focus:border-[#66afe9]"
                  >
                    <option value="+91">+91</option>
                  </select>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="flex-1 px-3 py-2 border-y border-r border-gray-300 rounded-r bg-white focus:outline-none focus:border-[#66afe9]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 md:col-span-6">
                  <label className="block text-sm text-gray-600 mb-1">
                    State
                  </label>
                  <div className="flex gap-2">
                    <select
                      className="w-24 px-2 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                    >
                      <option value="like">Like</option>
                    </select>
                    <input
                      type="text"
                      name="state"
                      placeholder="Enter State"
                      value={formData.state}
                      onChange={handleChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                    />
                  </div>
                </div>

                <div className="col-span-12 md:col-span-6">
                  <label className="block text-sm text-gray-600 mb-1">
                    City
                  </label>
                  <div className="flex gap-2">
                    <select
                      className="w-24 px-2 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                    >
                      <option value="like">Like</option>
                    </select>
                    <input
                      type="text"
                      name="city"
                      placeholder="Enter City"
                      value={formData.city}
                      onChange={handleChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                    />
                  </div>
                </div>
                <div className="col-span-12">
                  <button
                    type="button"
                    onClick={handleSearch}
                    className="w-full px-4 py-2 bg-[#337ab7] text-white rounded hover:bg-[#286090] focus:outline-none"
                  >
                    Search School/College
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  School ID
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="schoolId"
                    placeholder="Enter school ID"
                    value={formData.schoolId}
                    onChange={handleChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                  />
                  <button
                    type="button"
                    onClick={handleValidate}
                    className="px-6 py-2 bg-[#337ab7] text-white rounded hover:bg-[#286090] focus:outline-none"
                  >
                    Validate
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Select College Name<span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleChange}
                    required
                    className="flex-1 px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                  >
                    <option value="">Select College Name</option>
                    {collegeOptions.map((college) => (
                      <option key={college} value={college}>
                        {college}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 focus:outline-none"
                  >
                    Help
                  </button>
                </div>
                {formData.collegeName === 'Other' && (
                  <input
                    type="text"
                    name="otherCollegeName"
                    placeholder="Enter College Name"
                    value={formData.otherCollegeName}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#66afe9]"
                  />
                )}
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#5cb85c] text-white rounded hover:bg-[#449d44] focus:outline-none"
                >
                  Register
                </button>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="px-6 py-2 bg-[#d9534f] text-white rounded hover:bg-[#c9302c] focus:outline-none"
                >
                  Back
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}