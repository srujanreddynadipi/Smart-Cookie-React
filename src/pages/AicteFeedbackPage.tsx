import React, { useState } from 'react';
import { DashboardPage } from './DashboardPage';
import { 
  User, 
  Calendar, 
  BookOpen, 
  Plus, 
  X, 
  Star,
  MessageSquare,
  Send,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  Users,
  Clock,
  Award
} from 'lucide-react';

// First, add a type for feedback questions
type FeedbackQuestion = {
  no: string;
  question: string;
  subQuestions?: FeedbackQuestion[];
};

export const AicteFeedbackPage: React.FC = () => {
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [academicYear, setAcademicYear] = useState('2015-2016');
  const [subject, setSubject] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [subjectForm, setSubjectForm] = useState({
    code: '',
    name: '',
    type: '',
    courseLevel: '',
    department: '',
    branch: '',
    class: '',
    division: '',
    semester: ''
  });
  const [ratings, setRatings] = useState<{[key: string]: number}>({});
  const [comment, setComment] = useState('');

  const teachers = [
    'Ashwini Nitin Chavan',
    'ujwal sureshrao warbhe',
    'akshay madhukarrao faige',
    'Dhiraj Manohar Dhane',
    'bhawna arun kumar mewara'
  ];

  const academicYears = [
    '2015-2016',
    '2015-2020',
    '2016-2017',
    '2017-2018'
  ];

  const feedbackQuestions: FeedbackQuestion[] = [
    { no: '1', question: 'Has the Teacher covered entire Syllabus as prescribed by University / College / Board ?' },
    { no: '2', question: 'Has the Teacher covered relevant topics beyond syllabus' },
    { 
      no: '3', 
      question: 'Effectiveness of Teacher in terms of:',
      subQuestions: [
        { no: '3.a', question: 'Technical content/course content' },
        { no: '3.b', question: 'Communication skills' },
        { no: '3.c', question: 'Use of teaching aids' }
      ]
    },
    { no: '4', question: 'Pace on which contents were covered' },
    { no: '5', question: 'Motivation and inspiration for students to learn' },
    { 
      no: '6', 
      question: 'Support for the development of Students\' skill',
      subQuestions: [
        { no: '6.a', question: 'Practical demonstration' },
        { no: '6.b', question: 'Hands on training' }
      ]
    },
    { no: '7', question: 'Clarity of expectations of students' },
    { no: '8', question: 'Feedback provided on Students\' progress' },
    { no: '9', question: 'Willingness to offer help and advice to students.' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSubjectForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your submit logic here
    setShowModal(false);
  };

  const handleRatingChange = (questionNo: string, rating: number) => {
    setRatings(prev => ({
      ...prev,
      [questionNo]: rating
    }));
  };

  return (
    <div className="flex-1 w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <DashboardPage>
        <div className="p-6 w-full">
          <div className="w-full max-w-7xl mx-auto">
            {/* Enhanced Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    AICTE Feedback
                  </h1>
                  <p className="text-gray-600">Share your valuable feedback about teachers</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <a href="/" className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1">
                  <span>Home</span>
                </a>
                <span className="text-gray-400">/</span>
                <span className="text-sm font-medium text-gray-700">AICTE Feedback</span>
              </div>
            </div>
            
            {/* Enhanced Form Container */}
            <div className="bg-white/70 backdrop-blur-sm shadow-lg rounded-3xl p-8 border border-white/20">
              <div className="space-y-8">
                {/* Teacher Selection */}
                <div className="space-y-3">
                  <label htmlFor="teacher" className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <User className="h-5 w-5 text-purple-500" />
                    <span>Select Teacher</span>
                  </label>
                  <select
                    id="teacher"
                    value={selectedTeacher}
                    onChange={(e) => setSelectedTeacher(e.target.value)}
                    className="w-full pl-4 pr-10 py-4 text-base border-2 border-purple-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent rounded-xl transition-all duration-200 hover:border-purple-300"
                  >
                    <option value="">------------Choose Teacher------------</option>
                    {teachers.map((teacher) => (
                      <option key={teacher} value={teacher}>
                        {teacher}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Academic Year Selection */}
                <div className="space-y-3">
                  <label htmlFor="academic-year" className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <span>Academic Year</span>
                  </label>
                  <select
                    id="academic-year"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full pl-4 pr-10 py-4 text-base border-2 border-blue-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-xl transition-all duration-200 hover:border-blue-300"
                  >
                    {academicYears.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subject Selection */}
                <div className="space-y-3">
                  <label htmlFor="subject" className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                    <BookOpen className="h-5 w-5 text-green-500" />
                    <span>Subject</span>
                  </label>
                  <select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full pl-4 pr-10 py-4 text-base border-2 border-green-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent rounded-xl transition-all duration-200 hover:border-green-300"
                  >
                    <option value="">Select Subject</option>
                    {/* Add subject options here */}
                  </select>
                </div>

                {/* Enhanced Manual Subject Addition */}
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200">
                  <div className="flex items-center space-x-3">
                    <Plus className="h-6 w-6 text-indigo-500" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Add Subject Manually</h3>
                      <p className="text-sm text-gray-600">Create a new subject entry</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-xl hover:from-indigo-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Subject
                  </button>
                </div>

                {/* Enhanced Modal Dialog */}
                {showModal && (
                  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20">
                      <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                            <Plus className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900">Add Subject Manually</h3>
                            <p className="text-gray-600">Fill in the subject details below</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowModal(false)}
                          className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                        >
                          <X className="h-6 w-6 text-gray-500" />
                        </button>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {/* Subject Code */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Subject Code<span className="text-red-500 ml-1">*</span>
                            </label>
                            <input
                              type="text"
                              name="code"
                              required
                              value={subjectForm.code}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Subject Name */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Subject Name<span className="text-red-500 ml-1">*</span>
                            </label>
                            <input
                              type="text"
                              name="name"
                              required
                              value={subjectForm.name}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Subject Type */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Subject Type
                            </label>
                            <input
                              type="text"
                              name="type"
                              value={subjectForm.type}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Course Level */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Course Level
                            </label>
                            <input
                              type="text"
                              name="courseLevel"
                              value={subjectForm.courseLevel}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Department */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Department
                            </label>
                            <input
                              type="text"
                              name="department"
                              value={subjectForm.department}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Branch */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Branch
                            </label>
                            <input
                              type="text"
                              name="branch"
                              value={subjectForm.branch}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Class */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Class
                            </label>
                            <input
                              type="text"
                              name="class"
                              value={subjectForm.class}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Division */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Division
                            </label>
                            <input
                              type="text"
                              name="division"
                              value={subjectForm.division}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>

                          {/* Semester */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Semester<span className="text-red-500 ml-1">*</span>
                            </label>
                            <input
                              type="text"
                              name="semester"
                              required
                              value={subjectForm.semester}
                              onChange={handleInputChange}
                              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 hover:border-gray-300"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                          <button
                            type="button"
                            onClick={() => setShowModal(false)}
                            className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors duration-200"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 transform hover:scale-105"
                          >
                            <CheckCircle2 className="h-5 w-5 mr-2 inline" />
                            Submit
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Enhanced Feedback Form */}
            <div className="space-y-8 mt-8">
              <div className="bg-white/70 backdrop-blur-sm shadow-lg rounded-3xl overflow-hidden border border-white/20">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
                  <div className="flex items-center space-x-3">
                    <Sparkles className="h-6 w-6 text-white" />
                    <h3 className="text-xl font-bold text-white">Teacher Evaluation Questions</h3>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider w-16">
                          NO
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          <div className="flex items-center space-x-2">
                            <GraduationCap className="h-4 w-4" />
                            <span>QUESTIONS</span>
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider w-48">
                          <div className="flex items-center space-x-2">
                            <Star className="h-4 w-4" />
                            <span>RATING</span>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {feedbackQuestions.map((question) => (
                        <>
                          <tr key={question.no} className="hover:bg-blue-50/50 transition-colors duration-200">
                            <td className="px-6 py-5 whitespace-nowrap">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                <span className="text-sm font-bold text-white">{question.no}</span>
                              </div>
                            </td>
                            <td className="px-6 py-5 text-sm font-medium text-gray-900">{question.question}</td>
                            <td className="px-6 py-5 whitespace-nowrap">
                              {!question.subQuestions && (
                                <div className="flex space-x-2">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      onClick={() => handleRatingChange(question.no, star)}
                                      className={`w-8 h-8 rounded-full transition-all duration-200 transform hover:scale-110 ${
                                        ratings[question.no] >= star 
                                          ? 'text-yellow-400 scale-110' 
                                          : 'text-gray-300 hover:text-yellow-300'
                                      }`}
                                    >
                                      <Star className="h-6 w-6 fill-current" />
                                    </button>
                                  ))}
                                </div>
                              )}
                            </td>
                          </tr>
                          {question.subQuestions?.map((subQ) => (
                            <tr key={subQ.no} className="bg-gradient-to-r from-blue-50/30 to-purple-50/30 hover:from-blue-50/50 hover:to-purple-50/50 transition-colors duration-200">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center">
                                  <span className="text-xs font-bold text-white">{subQ.no}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900 pl-12">{subQ.question}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex space-x-2">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      onClick={() => handleRatingChange(subQ.no, star)}
                                      className={`w-8 h-8 rounded-full transition-all duration-200 transform hover:scale-110 ${
                                        ratings[subQ.no] >= star 
                                          ? 'text-yellow-400 scale-110' 
                                          : 'text-gray-300 hover:text-yellow-300'
                                      }`}
                                    >
                                      <Star className="h-6 w-6 fill-current" />
                                    </button>
                                  ))}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Enhanced Comment Section */}
              <div className="bg-white/70 backdrop-blur-sm shadow-lg rounded-3xl p-8 border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="h-6 w-6 text-blue-500" />
                    <label htmlFor="comment" className="text-lg font-bold text-gray-900">
                      Share Your Additional Comments
                    </label>
                  </div>
                  <textarea
                    id="comment"
                    rows={6}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Please share any additional feedback or suggestions..."
                    className="w-full border-2 border-blue-200 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-blue-300 resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105 shadow-lg"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Submit Feedback
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardPage>
    </div>
  );
};