// API Configuration
const USE_REAL_API = false; // Set to true to use real backend API
const API_BASE_URL = USE_REAL_API ? 'https://dev.smartcookie.in' : 'http://localhost:3001';

// API Helper function
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  // Add auth token if available
  const token = localStorage.getItem('authToken');
  if (token) {
    defaultOptions.headers = {
      ...defaultOptions.headers,
      'Authorization': `Bearer ${token}`,
    };
  }

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    throw new Error(`API call failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

// Mock data for local development
const mockData = {
  studentPoints: {
    green_points: 120,
    water_points: 45,
  },
  teacherPoints: {
    blue_points: 85,
    water_points: 30,
    gift_points: {
      available: 25,
      earned: 50,
      gifted: 25,
    },
  },
  activities: [
    { sc_id: 1, sc_list: 'Assignment Submission', sc_type: 'Academic', sc_outofpoint: 10, marks: 5 },
    { sc_id: 2, sc_list: 'Class Participation', sc_type: 'Behavioral', sc_outofpoint: 5, marks: 3 },
    { sc_id: 3, sc_list: 'Project Work', sc_type: 'Academic', sc_outofpoint: 15, marks: 10 },
    { sc_id: 4, sc_list: 'Help Others', sc_type: 'Social', sc_outofpoint: 8, marks: 4 },
  ],
  thanqReasons: [
    { id: 1, reason_text: 'Excellent Teaching' },
    { id: 2, reason_text: 'Helping Students' },
    { id: 3, reason_text: 'Innovation in Class' },
    { id: 4, reason_text: 'Extra Support' },
  ],
  students: [
    { Stud_Member_Id: 1, std_PRN: 'PRN001', std_complete_name: 'John Doe', std_dept: 'Computer Science', std_class: 'FE' },
    { Stud_Member_Id: 2, std_PRN: 'PRN002', std_complete_name: 'Jane Smith', std_dept: 'Information Technology', std_class: 'SE' },
    { Stud_Member_Id: 3, std_PRN: 'PRN003', std_complete_name: 'Mike Johnson', std_dept: 'Electronics', std_class: 'TE' },
  ],
  pointsLogs: [
    { 
      id: 1, 
      sc_point: 10, 
      point_date: '2025-01-10', 
      teacher_name: 'Prof. Smith', 
      activity_name: 'Assignment Submission',
      reason: 'Excellent work on data structures assignment'
    },
    { 
      id: 2, 
      sc_point: 5, 
      point_date: '2025-01-09', 
      teacher_name: 'Prof. Johnson', 
      activity_name: 'Class Participation',
      reason: 'Active participation in discussion'
    },
  ],
};

// Points Service Interface
export interface StudentPoints {
  green_points: number;
  water_points: number;
}

export interface TeacherPoints {
  blue_points: number;
  water_points: number;
  gift_points: {
    available: number;
    earned: number;
    gifted: number;
  };
}

export interface Activity {
  sc_id: number;
  sc_list: string;
  sc_type: string;
  sc_outofpoint: number;
  marks: number;
}

export interface ThanQReason {
  id: number;
  reason_text: string;
}

export interface Student {
  Stud_Member_Id: number;
  std_PRN: string;
  std_complete_name: string;
  std_dept: string;
  std_class: string;
}

export interface PointsLog {
  id: number;
  sc_point: number;
  point_date: string;
  teacher_name?: string;
  activity_name?: string;
  reason?: string;
  reason_text?: string;
}

// Points Service Functions
export const pointsService = {
  // Get student points
  async getStudentPoints(): Promise<StudentPoints> {
    if (!USE_REAL_API) {
      return mockData.studentPoints;
    }

    try {
      const response = await apiCall('/api/student/points');
      return response.data;
    } catch (error) {
      console.error('Error fetching student points:', error);
      throw error;
    }
  },

  // Get teacher points
  async getTeacherPoints(): Promise<TeacherPoints> {
    if (!USE_REAL_API) {
      return mockData.teacherPoints;
    }

    try {
      const response = await apiCall('/api/teacher/points');
      return response.data;
    } catch (error) {
      console.error('Error fetching teacher points:', error);
      throw error;
    }
  },

  // Get activities list
  async getActivities(): Promise<Activity[]> {
    if (!USE_REAL_API) {
      return mockData.activities;
    }

    try {
      const response = await apiCall('/api/activities');
      return response.data;
    } catch (error) {
      console.error('Error fetching activities:', error);
      throw error;
    }
  },

  // Get ThanQ reasons
  async getThanQReasons(): Promise<ThanQReason[]> {
    if (!USE_REAL_API) {
      return mockData.thanqReasons;
    }

    try {
      const response = await apiCall('/api/thanq/reasons');
      return response.data;
    } catch (error) {
      console.error('Error fetching ThanQ reasons:', error);
      throw error;
    }
  },

  // Get students list
  async getStudents(): Promise<Student[]> {
    if (!USE_REAL_API) {
      return mockData.students;
    }

    try {
      const response = await apiCall('/api/students');
      return response.data;
    } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
    }
  },

  // Search students
  async searchStudents(nameKey: string): Promise<Student[]> {
    if (!USE_REAL_API) {
      return mockData.students.filter(student => 
        student.std_complete_name.toLowerCase().includes(nameKey.toLowerCase())
      );
    }

    try {
      const response = await apiCall(`/api/students/search?name_key=${encodeURIComponent(nameKey)}`);
      return response.data;
    } catch (error) {
      console.error('Error searching students:', error);
      throw error;
    }
  },

  // Assign points to student
  async assignPoints(data: {
    User_Std_id: string | number;
    activity_id: number;
    reward_value: number;
    User_date: string;
    point_type: string;
    Comment?: string;
    subject_id?: string;
  }): Promise<{ transaction_id: number }> {
    if (!USE_REAL_API) {
      // Mock successful assignment
      return { transaction_id: Math.floor(Math.random() * 1000) };
    }

    try {
      const response = await apiCall('/api/points/assign', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      return response.data;
    } catch (error) {
      console.error('Error assigning points:', error);
      throw error;
    }
  },

  // Assign ThanQ points
  async assignThanQPoints(data: {
    t_id: string | number;
    points: number;
    ThanQreason_id: number;
    entity?: string;
  }): Promise<{ transaction_id: number }> {
    if (!USE_REAL_API) {
      // Mock successful assignment
      return { transaction_id: Math.floor(Math.random() * 1000) };
    }

    try {
      const response = await apiCall('/api/thanq/assign', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      return response.data;
    } catch (error) {
      console.error('Error assigning ThanQ points:', error);
      throw error;
    }
  },

  // Get points logs
  async getPointsLogs(offset: number = 0, limit: number = 50): Promise<PointsLog[]> {
    if (!USE_REAL_API) {
      return mockData.pointsLogs;
    }

    try {
      const response = await apiCall(`/api/points/logs?offset=${offset}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching points logs:', error);
      throw error;
    }
  },
};

export default pointsService;
