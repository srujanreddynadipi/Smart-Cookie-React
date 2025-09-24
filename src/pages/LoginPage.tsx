import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff } from 'lucide-react';

// Dummy credentials (for non-school flows)
const DUMMY_CREDENTIALS = {
  student: { email: 'student@smartcookie.in', password: 'student123' },
  teacher: { email: 'teacher@smartcookie.in', password: 'teacher123' },
  admin: { email: 'admin@smartcookie.in', password: 'admin123' },
  sponsor: { email: 'sponsor@smartcookie.in', password: 'sponsor123' },
  parent: { email: 'parent@smartcookie.in', password: 'parent123' },
  school: { email: '', password: '' }
};

type UserType = 'student' | 'teacher' | 'admin' | 'sponsor' | 'parent' | 'school';
type SchoolIdentifier = 'email' | 'mobile';

const cleanMobile = (s: string) => {
  if (!s) return '';
  const digits = s.replace(/\D/g, '');
  return digits.slice(-10);
};

const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'USA (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+971', label: 'UAE (+971)' },
];

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<UserType>('student');
  const [schoolIdentifier, setSchoolIdentifier] = useState<SchoolIdentifier>('email');
  const [countryCode, setCountryCode] = useState<string>('+91');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
    schoolId: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const selectUserType = (type: UserType) => {
    setUserType(type);
    const dummy = DUMMY_CREDENTIALS[type];
    setFormData({
      email: dummy.email || '',
      password: dummy.password || '',
      rememberMe: false,
      schoolId: ''
    });
    setSchoolIdentifier('email');
    setCountryCode('+91');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (userType !== 'school') {
      const credentials = DUMMY_CREDENTIALS[userType];
      if (formData.email === credentials.email && formData.password === credentials.password) {
        if (userType === 'admin') {
          localStorage.setItem('userType', 'admin');
          localStorage.setItem('userEmail', formData.email);
          navigate('/admin');
        } else if (userType === 'sponsor') {
          localStorage.setItem('userType', 'sponsor');
          localStorage.setItem('userEmail', formData.email);
          navigate('/sponsor-dashboard');
        } else {
          localStorage.setItem('userType', userType);
          localStorage.setItem('userEmail', formData.email);
          navigate('/adminPoints-dashboard');
        }
        return;
      } else {
        setError('Invalid email or password');
        return;
      }
    }

    // School flow
    const rawIdentifier = formData.email.trim();
    const admin_password = formData.password;
    const school_id = formData.schoolId.trim();
    const user_type = schoolIdentifier;

    if (!rawIdentifier || !admin_password || !school_id) {
      setError('Please fill all fields');
      return;
    }

    const admin_email = user_type === 'mobile'
      ? `${countryCode}${cleanMobile(rawIdentifier)}`
      : rawIdentifier;

    console.log('Login payload', { admin_email, admin_password, school_id, user_type });

    setLoading(true);
    try {
      // const url = 'http://localhost:5005/api/auth/school-login';
      const url = 'http://94.136.186.169:5005/api/auth/school-login';

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ admin_email, admin_password, school_id, user_type })
      });

      const data = await res.json();
      console.log('Login response', data);

      if (data?.responseStatus === 200 && Array.isArray(data.posts) && data.posts.length) {
        const apiSchool = data.posts[0];
        const schoolInfo: any = {
          school_name: apiSchool.school_name,
          school_id: apiSchool.school_id,
          group_name: apiSchool.group_name,
          city: apiSchool.scadmin_city || apiSchool.address,
          is_admin: true,
          school_balance_point: Number(apiSchool.school_balance_point) || 0,
          balance_blue_points: Number(apiSchool.balance_blue_points) || 0,
          balance_water_point: Number(apiSchool.balance_water_point) || 0,
          assign_friendship_points: Number(apiSchool.assign_friendship_points) || 0,
          assign_brown_points: Number(apiSchool.assign_brown_points) || 0,
          balance_gray_points: Number(apiSchool.balance_gray_points) || 0,
          assign_gold_points: Number(apiSchool.assign_gold_points) || 0
        };
        localStorage.setItem('schoolInfo', JSON.stringify(schoolInfo));
        localStorage.setItem('userType', 'school');
        localStorage.setItem('userEmail', admin_email);
        navigate('/school/schoolDashboard');
      } else {
        setError(data?.responseMessage || 'School login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error — please try again');
    } finally {
      setLoading(false);
    }
  };

  const credentialLabel = userType === 'school'
    ? (schoolIdentifier === 'email' ? 'Email Address' : 'Mobile Number')
    : 'Email Address';

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="py-8 px-6 sm:px-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
              <p className="mt-2 text-gray-600">Sign in to your Smart Cookie account</p>
            </div>

            <div className="mb-6">
              <div className="grid grid-cols-3 gap-2 mb-6">
                {(['student', 'teacher', 'admin', 'sponsor', 'parent', 'school'] as UserType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`py-2 px-4 text-sm font-medium rounded-md transition-colors 
                      ${userType === type ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    onClick={() => selectUserType(type)}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  {userType === 'school' && (
                    <>
                      {/* Full-width Login With selector (stacked) */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Login With</label>
                        <select
                          value={schoolIdentifier}
                          onChange={(e) => setSchoolIdentifier(e.target.value as SchoolIdentifier)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        >
                          <option value="email">Email</option>
                          <option value="mobile">Mobile</option>
                        </select>
                      </div>

                      {/* Full-width country code dropdown shown only for mobile */}
                      {schoolIdentifier === 'mobile' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Country Code</label>
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          >
                            {COUNTRY_CODES.map(cc => (
                              <option key={cc.code} value={cc.code}>{cc.label}</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* School ID (full width) */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">School ID</label>
                        <input
                          name="schoolId"
                          value={formData.schoolId}
                          onChange={handleChange}
                          placeholder="School ID"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          required
                        />
                      </div>
                    </>
                  )}

                  {/* Credential input */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">{credentialLabel}</label>
                    <div className="mt-1">
                      <input
                        id="email"
                        name="email"
                        type={schoolIdentifier === 'mobile' && userType === 'school' ? 'tel' : 'email'}
                        inputMode={schoolIdentifier === 'mobile' && userType === 'school' ? 'numeric' : 'email'}
                        pattern={schoolIdentifier === 'mobile' && userType === 'school' ? "[0-9+\\-\\s()]{7,}" : undefined}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                        placeholder={schoolIdentifier === 'mobile' && userType === 'school' ? 'e.g. 9123456789' : 'you@example.com'}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    <div className="mt-1 relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        name="rememberMe"
                        type="checkbox"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">Remember me</label>
                    </div>

                    <div className="text-sm">
                      <a href="#" className="font-medium text-primary-600 hover:text-primary-500">Forgot password?</a>
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      disabled={loading}
                    >
                      <LogIn className="h-5 w-5 mr-2" />
                      {loading ? 'Signing in...' : 'Sign in'}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">Don't have an account? <a href="/register" className="font-medium text-primary-600 hover:text-primary-500">Register now</a></p>
            </div>
          </div>
        </div>

        <div className="mt-8 max-w-md mx-auto">
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <LogIn className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700"><strong>Demo Credentials:</strong></p>
                <ul className="mt-2 text-sm text-blue-700 space-y-1">
                  {Object.entries(DUMMY_CREDENTIALS).map(([type, creds]) => (
                    <li key={type}>
                      <strong>{type.charAt(0).toUpperCase() + type.slice(1)}:</strong> {(creds as any).email} / {(creds as any).password}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
