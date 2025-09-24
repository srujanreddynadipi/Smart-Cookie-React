import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

// Replaced react-icons/fa with inline SVG icons to fix the compilation error.
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const LogOutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-2 0V4H5v12h11v-2a1 1 0 112 0v3a2 2 0 01-2 2H4a2 2 0 01-2-2V3a2 2 0 012-2h12a2 2 0 012 2v2a1 1 0 01-2 0V3H3z" clipRule="evenodd" />
  </svg>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500 hover:text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l-6.864 6.864a1 1 0 00-.293.707l-.293 2.12a1 1 0 001.17 1.17l2.12-.293a1 1 0 00.707-.293l6.864-6.864a2 2 0 000-2.828l-2.121-2.121a2 2 0 00-2.828 0z" />
  </svg>
);

const DeleteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 hover:text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const CheckCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.293a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
  </svg>
);

const StoreIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M4.5 3.75a3 3 0 00-3 3v.75h21v-.75a3 3 0 00-3-3h-15.75zM4.5 9V.75h15V9h-15zm-3 9v-6h21v6a3 3 0 01-3 3h-15a3 3 0 01-3-3zM4.5 12h15v6h-15v-6zm3 1.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" clipRule="evenodd" />
  </svg>
);

const TagsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M5.47 2.47a.75.75 0 011.06 0l5.523 5.523.707.707 1.25.048a3.25 3.25 0 011.666 5.86l-2.523 2.522a2.49 2.49 0 00-.73 1.768v3.25a.75.75 0 01-1.5 0v-3.25a.99.99 0 01-.293-.707l-.707-.707-5.525-5.525a.75.75 0 010-1.06l5.525-5.524a.75.75 0 01.53-.22H11.5a.75.75 0 010 1.5h-.75v1.5a.75.75 0 001.5 0V8.293l5.021-5.022c.28-.28.79-.28 1.07 0l1.25 1.25a.75.75 0 010 1.06l-5.523 5.523a.75.75 0 01-1.06 0L12.5 11.293V11.5a.75.75 0 01-1.5 0V10.293l-5.525-5.525a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);

const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M10.788 3.212a.75.75 0 00-.576 0L7.182 4.191a.75.75 0 00-.472.531l-.226 2.529a.75.75 0 01-.52.664l-2.028.989a.75.75 0 00-.334 1.151l1.171 1.95a.75.75 0 01-.194.88l-1.637 1.838a.75.75 0 00.194 1.06l1.637 1.838a.75.75 0 01.194.88l-1.171 1.95a.75.75 0 00.334 1.151l2.028.989a.75.75 0 01.52.664l.226 2.529a.75.75 0 00.472.531l3.03 1.479a.75.75 0 00.576 0l3.03-1.479a.75.75 0 00.472-.531l.226-2.529a.75.75 0 01.52-.664l2.028-.989a.75.75 0 00.334-1.151l-1.171-1.95a.75.75 0 01-.194-.88l1.637-1.838a.75.75 0 00-.194-1.06l-1.637-1.838a.75.75 0 01-.194-.88l1.171-1.95a.75.75 0 00-.334-1.151l-2.028-.989a.75.75 0 01-.52-.664l-.226-2.529a.75.75 0 00-.472-.531l-3.03-1.479z" clipRule="evenodd" />
  </svg>
);

// Define types for the sponsor summary data
interface SponsorSummary {
    id: number;
    sp_name: string;
    sp_img_path: string | null;
    source: string | null;
    sp_company: string | null;
    sp_address: string;
    sp_email: string;
    sp_phone: string;
    sp_website: string | null;
    sp_date: string | null;
    amount: string;
    sales_person_id: number | null;
    v_category: string;
    v_responce_status: string | null;
    comment: string | null;
    calback_date_time: string | null;
    v_status: string | null;
    lat: string | null;
    lon: string | null;
    sales_p_lat: string | null;
    sales_p_lon: string | null;
    entity_id: number | null;
    user_member_id: number | null;
    platform_source: string | null;
    app_version: string | null;
    payment_method: string;
    sp_country: string;
    calculated_lat: string | null;
    calculated_lon: string | null;
    sponsor_contribution_points_earned: number | null;
}

interface ApiResponse {
    response_status: string;
    current_page: number;
    total_records: number;
    total_pages: number;
    data: SponsorSummary[];
    message?: string;
    error_details?: string;
}

interface SponsorSummarySectionProps {
  data: SponsorSummary[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalRecords: number;
    limit: number;
  };
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onFilter: () => void;
  onReset: () => void;
  loading: boolean;
  error: string | null;
  filters: {
    fromDate: string;
    toDate: string;
    personId: string;
    category: string;
  };
  setFilters: {
    setFromDate: React.Dispatch<React.SetStateAction<string>>;
    setToDate: React.Dispatch<React.SetStateAction<string>>;
    setPersonId: React.Dispatch<React.SetStateAction<string>>;
    setCategory: React.Dispatch<React.SetStateAction<string>>;
  };
}

const SponsorSummarySection: React.FC<SponsorSummarySectionProps> = ({ 
    data, 
    pagination, 
    onPageChange, 
    onLimitChange, 
    onFilter, 
    onReset, 
    loading, 
    error, 
    filters, 
    setFilters 
}) => {

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-gray-200 text-gray-800 font-semibold text-lg p-4 rounded-t-lg -mx-6 -mt-6 mb-6">
                Sponsor Dashboard Summary
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <input type="date" value={filters.fromDate} onChange={e => setFilters.setFromDate(e.target.value)} className="p-2 border rounded" />
                <input type="date" value={filters.toDate} onChange={e => setFilters.setToDate(e.target.value)} className="p-2 border rounded" />
                <input type="text" placeholder="Sales Person ID" value={filters.personId} onChange={e => setFilters.setPersonId(e.target.value)} className="p-2 border rounded" />
                <input type="text" placeholder="Category" value={filters.category} onChange={e => setFilters.setCategory(e.target.value)} className="p-2 border rounded" />
            </div>
            <div className="flex items-center gap-4 mb-6">
              <button onClick={onFilter} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Filter</button>
              <button onClick={onReset} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Reset</button>
            </div>


            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full table-auto border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 text-sm font-semibold">
                            <th className="py-2 px-4 border-b">Sponsor Name</th>
                            <th className="py-2 px-4 border-b">Company</th>
                            <th className="py-2 px-4 border-b">Category</th>
                            <th className="py-2 px-4 border-b">Amount</th>
                            <th className="py-2 px-4 border-b">Payment Method</th>
                            <th className="py-2 px-4 border-b">Date</th>
                            <th className="py-2 px-4 border-b">Email</th>
                            <th className="py-2 px-4 border-b">Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map(sponsor => (
                            <tr key={sponsor.id} className="border-b hover:bg-gray-50 text-gray-800 text-sm">
                                <td className="py-2 px-4">{sponsor.sp_name}</td>
                                <td className="py-2 px-4">{sponsor.sp_company || 'N/A'}</td>
                                <td className="py-2 px-4">{sponsor.v_category}</td>
                                <td className="py-2 px-4">{sponsor.amount}</td>
                                <td className="py-2 px-4">{sponsor.payment_method}</td>
                                <td className="py-2 px-4">{sponsor.sp_date ? new Date(sponsor.sp_date).toLocaleDateString() : 'N/A'}</td>
                                <td className="py-2 px-4">{sponsor.sp_email}</td>
                                <td className="py-2 px-4">{sponsor.sp_phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
                <div>
                    <span className="text-sm text-gray-700">
                        Page {pagination.currentPage} of {pagination.totalPages} (Total: {pagination.totalRecords} records)
                    </span>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => onPageChange(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 1}
                        className="px-3 py-1 border rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <button
                        onClick={() => onPageChange(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === pagination.totalPages}
                        className="px-3 py-1 border rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
                 <div className="flex items-center space-x-2">
                    <select value={pagination.limit} onChange={e => onLimitChange(Number(e.target.value))} className="p-1 border border-gray-300 rounded-md text-sm">
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>
                    <span className="text-sm text-gray-700">records per page</span>
                </div>
            </div>
        </div>
    );
};


const SidebarMenuItem = ({ label, icon, isSelected, onClick }: { label: string; icon: React.ReactNode; isSelected: boolean; onClick: () => void; }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 w-full p-3 rounded-lg text-left transition-colors duration-200 ease-in-out ${
        isSelected ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-red-500'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
};

const FormSection = ({ title, children }: { title: string; children: React.ReactNode; }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="bg-purple-700 text-white font-semibold text-lg p-4 rounded-t-lg -mx-6 -mt-6 mb-6">
        {title}
      </div>
      {children}
    </div>
  );
};

const CouponsLogSection = ({ title, data }: { title: string; data: any[] }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="bg-gray-200 text-gray-800 font-semibold text-lg p-4 rounded-t-lg -mx-6 -mt-6 mb-6">
        {title} <span className="text-sm bg-gray-500 text-white rounded-md px-2 py-1 ml-2">{data.length}</span>
      </div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-700">Show</label>
          <select className="p-1 border border-gray-300 rounded-md text-sm">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <span className="text-sm text-gray-700">entries</span>
        </div>
        <div>
          <input type="text" placeholder="Search" className="p-1 border border-gray-300 rounded-md text-sm" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm font-semibold">
              <th className="py-2 px-4 border-b">Sr.No.</th>
              <th className="py-2 px-4 border-b">Product</th>
              <th className="py-2 px-4 border-b">Discount</th>
              <th className="py-2 px-4 border-b">Points</th>
              <th className="py-2 px-4 border-b">Start Date</th>
              <th className="py-2 px-4 border-b">End Date</th>
              <th className="py-2 px-4 border-b">Category</th>
              <th className="py-2 px-4 border-b">Price</th>
              <th className="py-2 px-4 border-b">Buy</th>
              <th className="py-2 px-4 border-b">Buy_Get</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Edit</th>
              <th className="py-2 px-4 border-b">Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 text-gray-800 text-sm">
                <td className="py-2 px-4 text-center">{row.srNo}</td>
                <td className="py-2 px-4 text-center">{row.product}</td>
                <td className="py-2 px-4 text-center">{row.discount}</td>
                <td className="py-2 px-4 text-center">{row.points}</td>
                <td className="py-2 px-4 text-center">{row.startDate}</td>
                <td className="py-2 px-4 text-center">{row.endDate}</td>
                <td className="py-2 px-4 text-center">{row.category}</td>
                <td className="py-2 px-4 text-center">{row.price}</td>
                <td className="py-2 px-4 text-center">{row.buy}</td>
                <td className="py-2 px-4 text-center">{row.buyGet}</td>
                <td className="py-2 px-4 text-center">{row.status}</td>
                <td className="py-2 px-4 text-center"><EditIcon /></td>
                <td className="py-2 px-4 text-center"><DeleteIcon /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AcceptedCouponsSection = ({ title, data }: { title: string; data: any[] }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="bg-gray-200 text-gray-800 font-semibold text-lg p-4 rounded-t-lg -mx-6 -mt-6 mb-6">
        {title}
      </div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-700">Show</label>
          <select className="p-1 border border-gray-300 rounded-md text-sm">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <span className="text-sm text-gray-700">entries</span>
        </div>
        <div>
          <input type="text" placeholder="Search" className="p-1 border border-gray-300 rounded-md text-sm" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm font-semibold">
              <th className="py-2 px-4 border-b">Sr.No.</th>
              <th className="py-2 px-4 border-b">Image</th>
              <th className="py-2 px-4 border-b">Used By</th>
              <th className="py-2 px-4 border-b">User Type</th>
              <th className="py-2 px-4 border-b">Code</th>
              <th className="py-2 px-4 border-b">Product</th>
              <th className="py-2 px-4 border-b">Discount</th>
              <th className="py-2 px-4 border-b">Points</th>
              <th className="py-2 px-4 border-b">Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 text-gray-800 text-sm">
                <td className="py-2 px-4 text-center">{row.srNo}</td>
                <td className="py-2 px-4 text-center">
                  <img src={row.image} alt="User" className="w-10 h-10 rounded-full mx-auto" />
                </td>
                <td className="py-2 px-4 text-center">{row.usedBy}</td>
                <td className="py-2 px-4 text-center">{row.userType}</td>
                <td className="py-2 px-4 text-center">{row.code}</td>
                <td className="py-2 px-4 text-center">{row.product}</td>
                <td className="py-2 px-4 text-center">{row.discount}</td>
                <td className="py-2 px-4 text-center">{row.points}</td>
                <td className="py-2 px-4 text-center">{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const OrganizationSponsorUsageSection = ({ title, data }: { title: string; data: any[] }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="bg-gray-200 text-gray-800 font-semibold text-lg p-4 rounded-t-lg -mx-6 -mt-6 mb-6">
        {title}
      </div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-700">Show</label>
          <select className="p-1 border border-gray-300 rounded-md text-sm">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <span className="text-sm text-gray-700">entries</span>
        </div>
        <div>
          <input type="text" placeholder="Search" className="p-1 border border-gray-300 rounded-md text-sm" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm font-semibold">
              <th className="py-2 px-4 border-b">Sr.No.</th>
              <th className="py-2 px-4 border-b">Organization</th>
              <th className="py-2 px-4 border-b text-center" colSpan={3}>Student/Employee</th>
              <th className="py-2 px-4 border-b text-center" colSpan={3}>Teacher/Manager</th>
            </tr>
            <tr className="bg-gray-100 text-gray-600 text-sm font-semibold">
              <th className="py-2 px-4 border-b"></th>
              <th className="py-2 px-4 border-b"></th>
              <th className="py-2 px-4 border-b">Total</th>
              <th className="py-2 px-4 border-b">Used</th>
              <th className="py-2 px-4 border-b">Unused</th>
              <th className="py-2 px-4 border-b">Total</th>
              <th className="py-2 px-4 border-b">Used</th>
              <th className="py-2 px-4 border-b">Unused</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 text-gray-800 text-sm">
                <td className="py-2 px-4 text-center">{row.srNo}</td>
                <td className="py-2 px-4 text-left">{row.organization}</td>
                <td className="py-2 px-4 text-center">{row.student.total}</td>
                <td className="py-2 px-4 text-center">{row.student.used}</td>
                <td className="py-2 px-4 text-center">{row.student.unused}</td>
                <td className="py-2 px-4 text-center">{row.teacher.total}</td>
                <td className="py-2 px-4 text-center">{row.teacher.used}</td>
                <td className="py-2 px-4 text-center">{row.teacher.unused}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SponsorDashboard: React.FC = () => {
  const [selectedMenu, setSelectedMenu] = useState('Dashboard');
  const [couponsLogSubMenu, setCouponsLogSubMenu] = useState('Generated Coupons');
  const navigate=useNavigate();

  const [summaryData, setSummaryData] = useState<SponsorSummary[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit, setLimit] = useState(10);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [personId, setPersonId] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = (pageToFetch: number, limitToFetch: number) => {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({
          page: pageToFetch.toString(),
          limit: limitToFetch.toString(),
      });
      if (fromDate) params.append('from_date', fromDate);
      if (toDate) params.append('to_date', toDate);
      if (personId) params.append('person_id', personId);
      if (category) params.append('category', category);

      fetch(`https://devreact.smartcookie.in/api/sponsors/summary?${params.toString()}`)
        .then(response => response.json())
        .then((result: ApiResponse) => {
            if (result.response_status === 'success') {
                setSummaryData(result.data);
                setCurrentPage(result.current_page);
                setTotalPages(result.total_pages);
                setTotalRecords(result.total_records);
            } else {
                throw new Error(result.message || 'An unknown error occurred');
            }
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
  };

  useEffect(() => {
      fetchSummary(currentPage, limit);
  }, []); // Initial fetch

  const handleFilter = () => {
      setCurrentPage(1);
      fetchSummary(1, limit);
  };

  const handleReset = () => {
      setFromDate('');
      setToDate('');
      setPersonId('');
      setCategory('');
      setCurrentPage(1);
      setLimit(10);
      fetchSummary(1, 10);
  };

  const handlePageChange = (newPage: number) => {
      setCurrentPage(newPage);
      fetchSummary(newPage, limit);
  }

  const handleLimitChange = (newLimit: number) => {
      setLimit(newLimit);
      setCurrentPage(1);
      fetchSummary(1, newLimit);
  }

  const dashboardStats = useMemo(() => {
    // Note: Calculations for Shops, Amount, and Points are based on the data visible on the current page.
    // For an accurate total across all records, a dedicated dashboard API endpoint would be more efficient.
    const shops = new Set(summaryData.map(s => s.sp_company).filter(Boolean));
    const totalAmount = summaryData.reduce((sum, s) => sum + parseFloat(s.amount || '0'), 0);
    const totalPoints = summaryData.reduce((sum, s) => sum + (s.sponsor_contribution_points_earned || 0), 0);

    return {
        totalSponsors: totalRecords, // This value is the total from the API
        shopsManaged: shops.size,
        totalAmount: totalAmount,
        totalPoints: totalPoints,
    }
  }, [summaryData, totalRecords]);


  const handleLogOut=()=> {
   
    localStorage.removeItem('userType');
        localStorage.removeItem('userEmail');
     navigate('/login')
  }

  const generatedCouponsData = [
    { srNo: 1, product: 'Good Foodz', discount: '25%', points: '100', startDate: '06/09/2018', endDate: '06/03/2019', category: 'Electronics', price: 'INR 1500', buy: 0, buyGet: 0, status: 'VALID' },
    { srNo: 2, product: 'Sponsor Coupon', discount: '30%', points: '99', startDate: '04/09/2018', endDate: '04/03/2019', category: 'Tools and Hardware', price: 'INR 400', buy: 0, buyGet: 0, status: 'VALID' },
  ];

  const acceptedCouponsData = [
    { srNo: 1, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U1', usedBy: 'Paraga K Chougule', userType: 'Student', code: 'SCCE5B04CF4E', product: 'Transformer', discount: '20%', points: '60', date: '05/09/2018' },
    { srNo: 2, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U2', usedBy: 'Paraga K Chougule', userType: 'Student', code: 'SCFF2D1937AF', product: 'Transformer', discount: '20%', points: '50', date: '04/09/2018' },
    { srNo: 3, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U3', usedBy: 'Bhalkchandra Ganapatrao', userType: 'Teacher', code: 'SC7B79292FBD', product: 'Capacitor', discount: '20%', points: '50', date: '04/09/2018' },
    { srNo: 4, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U4', usedBy: 'Annasa S Chandure', userType: 'Student', code: 'SC9D87761602', product: 'salty', discount: '26%', points: '33', date: '24/09/2018' },
    { srNo: 5, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U5', usedBy: 'Rohan Yogi', userType: 'Student', code: 'SC19476FD22A', product: 'Noodles', discount: '100%', points: '0', date: '23/09/2018' },
    { srNo: 6, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U6', usedBy: 'Avinash Kulkarni', userType: 'Teacher', code: 'SCDBF6A05E0C', product: 'Choco chips', discount: '10%', points: '1', date: '23/09/2018' },
    { srNo: 7, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U7', usedBy: 'Rohan Yogi', userType: 'Student', code: 'SC802283D8E5', product: 'Noodles', discount: '100%', points: '0', date: '22/09/2018' },
    { srNo: 8, image: 'https://placehold.co/40x40/5c3316/ffffff?text=U8', usedBy: 'Rohan Yogi', userType: 'Student', code: 'SC7B7F856FAD', product: 'kaju marsala', discount: '30%', points: '50', date: '22/09/2018' },
  ];

  const organizationUsageData = [
    { srNo: 1, organization: 'Blue Planet InfoSolutions School Pune-34', student: { total: 14, used: 7, unused: 7 }, teacher: { total: 20, used: 2, unused: 18 } },
    { srNo: 2, organization: 'College of Engineering, Pune (COEP) - 106', student: { total: 71, used: 42, unused: 29 }, teacher: { total: 85, used: 17, unused: 68 } },
    { srNo: 3, organization: 'SC Test - 68', student: { total: 3, used: 2, unused: 1 }, teacher: { total: 27, used: 10, unused: 17 } },
  ];

  const renderContent = () => {
    switch (selectedMenu) {
      case 'Dashboard':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="p-3 bg-blue-100 rounded-full">
                            <CheckCircleIcon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-600">Total Sponsors</h3>
                            <p className="text-4xl font-bold text-blue-600">{dashboardStats.totalSponsors}</p>
                        </div>
                    </div>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="p-3 bg-indigo-100 rounded-full">
                            <StoreIcon className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-600">Shops Managed</h3>
                            <p className="text-4xl font-bold text-indigo-600">{dashboardStats.shopsManaged}</p>
                        </div>
                    </div>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="p-3 bg-pink-100 rounded-full">
                            <TagsIcon className="w-6 h-6 text-pink-600" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-600">Total Amount</h3>
                            <p className="text-4xl font-bold text-pink-600">${dashboardStats.totalAmount.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center">
                        <div className="p-3 bg-green-100 rounded-full">
                            <StarIcon className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-600">Sponsor Contribution Points</h3>
                            <p className="text-4xl font-bold text-green-600">{dashboardStats.totalPoints.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </div>
            <FormSection title="Accept SmartCookie Coupons">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Enter Coupon Code</label>
                  <input type="text" placeholder="Search" className="w-full p-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500" />
                </div>
                <div className="flex items-end">
                  <button className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600 transition-colors duration-200">Search</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
                <div className="flex">
                  <span className="font-semibold w-1/2">Coupon Code#:</span>
                  <span className="w-1/2"></span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-1/2">User Member ID:</span>
                  <span className="w-1/2"></span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-1/2">Balance Points:</span>
                  <span className="w-1/2"></span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-1/2">Issued To:</span>
                  <span className="w-1/2"></span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-1/2">Organization Name:</span>
                  <span className="w-1/2"></span>
                </div>
              </div>
            </FormSection>

            <FormSection title="Product Specific Discount , Standard Discount On Other Product , Free Product Using Points">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input type="radio" name="discount-type" className="form-radio text-purple-600 h-4 w-4" defaultChecked />
                  <label className="text-gray-700">Product Specific Discount</label>
                  <select className="flex-1 p-2 border border-gray-300 rounded-md">
                    <option>Select any one</option>
                  </select>
                </div>

                <div className="flex items-center space-x-3">
                  <input type="radio" name="discount-type" className="form-radio text-purple-600 h-4 w-4" />
                  <label className="text-gray-700">Standard Discount On Other Product</label>
                  <select className="flex-1 p-2 border border-gray-300 rounded-md">
                    <option>Select any one</option>
                  </select>
                  <input type="text" placeholder="Points" className="w-24 p-2 border border-gray-300 rounded-md" />
                  <input type="text" placeholder="Points" className="w-24 p-2 border border-gray-300 rounded-md" />
                </div>

                <div className="flex items-center space-x-3">
                  <input type="radio" name="discount-type" className="form-radio text-purple-600 h-4 w-4" />
                  <label className="text-gray-700">Free Product Using Points</label>
                  <input type="text" placeholder="Free Product Name" className="flex-1 p-2 border border-gray-300 rounded-md" />
                  <input type="text" placeholder="Points" className="w-24 p-2 border border-gray-300 rounded-md" />
                  <input type="text" placeholder="Points" className="w-24 p-2 border border-gray-300 rounded-md" />
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-6">
                <button className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors duration-200">Accept</button>
                <button className="bg-orange-500 text-white py-2 px-4 rounded-md hover:bg-orange-600 transition-colors duration-200">Cancel</button>
              </div>
            </FormSection>

            <FormSection title="Accept Sponsor Coupons">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Enter Coupon Code</label>
                  <input type="text" placeholder="Search" className="w-full p-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500" />
                </div>
                <div className="flex items-end">
                  <button className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors duration-200">Go!</button>
                </div>
              </div>
            </FormSection>
          </>
        );
      case 'Sponsor Summary':
        return <SponsorSummarySection 
            data={summaryData} 
            pagination={{ currentPage, totalPages, totalRecords, limit }}
            onPageChange={handlePageChange}
            onLimitChange={handleLimitChange}
            onFilter={handleFilter}
            onReset={handleReset}
            loading={loading}
            error={error}
            filters={{ fromDate, toDate, personId, category }}
            setFilters={{ setFromDate, setToDate, setPersonId, setCategory }}
        />;
      case 'Coupons Log':
        switch(couponsLogSubMenu) {
          case 'Generated Coupons':
            return <CouponsLogSection title="Generated Coupons" data={generatedCouponsData} />;
          case 'Accepted Coupons':
            return <AcceptedCouponsSection title="Accepted Sponsor Coupons" data={acceptedCouponsData} />;
          case 'Organization wise Sponsor Coupon Usage':
            return <OrganizationSponsorUsageSection title="Organization Wise Sponsor Coupon Usage" data={organizationUsageData} />;
          default:
            return null;
        }
      case 'Setup':
        return <div className="p-4 text-center">Setup content...</div>;
      case 'My Product Gallery':
        return <div className="p-4 text-center">My Product Gallery content...</div>;
      case 'Sponsor Map':
        return <div className="p-4 text-center">Sponsor Map content...</div>;
      case 'Profile':
        return <div className="p-4 text-center">Profile content...</div>;
      case 'Another Shop':
        return <div className="p-4 text-center">Another Shop content...</div>;
      case 'My QR Code':
        return <div className="p-4 text-center">My QR Code content...</div>;
      default:
        return null;
    }
  };

  return (
    <div className="flex overflow-y-auto bg-gray-100 font-inter">
      {/* Sidebar */}
      <aside className="w-64 bg-red-700 text-white flex flex-col p-4 shadow-lg">
        <div className="flex items-center justify-between p-4 mb-8">
          <h1 className="text-xl font-bold">SmartCookie</h1>
          <button className="text-white hover:text-gray-300">
            <MenuIcon />
          </button>
        </div>
        <div className="bg-red-800 p-4 rounded-lg mb-8">
          <span className="text-sm">BPSI OFFICIAL SPONSOR TEST</span>
          <p className="font-semibold">Sponsor</p>
          <span className="text-white bg-red-600 py-1 px-2 rounded-lg text-xs font-mono mt-2 inline-block">SP2670</span>
        </div>
        <nav className="flex-1 space-y-2">
          <SidebarMenuItem
            label="Dashboard"
            icon={<span className="text-lg">📊</span>}
            isSelected={selectedMenu === 'Dashboard'}
            onClick={() => { setSelectedMenu('Dashboard'); setCouponsLogSubMenu(''); }}
          />
           <SidebarMenuItem
            label="Sponsor Summary"
            icon={<span className="text-lg">📑</span>}
            isSelected={selectedMenu === 'Sponsor Summary'}
            onClick={() => { setSelectedMenu('Sponsor Summary'); setCouponsLogSubMenu(''); }}
          />
          <div className="relative">
            <SidebarMenuItem
              label="Coupons Log"
              icon={<span className="text-lg">📜</span>}
              isSelected={selectedMenu === 'Coupons Log'}
              onClick={() => setSelectedMenu('Coupons Log')}
            />
            {selectedMenu === 'Coupons Log' && (
              <div className="pl-6 pt-2 space-y-2">
                <SidebarMenuItem
                  label="Generated Coupons"
                  icon={<span className="text-lg">➡️</span>}
                  isSelected={couponsLogSubMenu === 'Generated Coupons'}
                  onClick={() => setCouponsLogSubMenu('Generated Coupons')}
                />
                <SidebarMenuItem
                  label="Accepted Coupons"
                  icon={<span className="text-lg">➡️</span>}
                  isSelected={couponsLogSubMenu === 'Accepted Coupons'}
                  onClick={() => setCouponsLogSubMenu('Accepted Coupons')}
                />
                <SidebarMenuItem
                  label="Organization wise Sponsor Coupon Usage"
                  icon={<span className="text-lg">➡️</span>}
                  isSelected={couponsLogSubMenu === 'Organization wise Sponsor Coupon Usage'}
                  onClick={() => setCouponsLogSubMenu('Organization wise Sponsor Coupon Usage')}
                />
              </div>
            )}
          </div>
          <SidebarMenuItem
            label="Setup"
            icon={<span className="text-lg">⚙️</span>}
            isSelected={selectedMenu === 'Setup'}
            onClick={() => { setSelectedMenu('Setup'); setCouponsLogSubMenu(''); }}
          />
          <SidebarMenuItem
            label="My Product Gallery"
            icon={<span className="text-lg">🖼️</span>}
            isSelected={selectedMenu === 'My Product Gallery'}
            onClick={() => { setSelectedMenu('My Product Gallery'); setCouponsLogSubMenu(''); }}
          />
          <SidebarMenuItem
            label="Sponsor Map"
            icon={<span className="text-lg">🗺️</span>}
            isSelected={selectedMenu === 'Sponsor Map'}
            onClick={() => { setSelectedMenu('Sponsor Map'); setCouponsLogSubMenu(''); }}
          />
          <SidebarMenuItem
            label="Profile"
            icon={<span className="text-lg">👤</span>}
            isSelected={selectedMenu === 'Profile'}
            onClick={() => { setSelectedMenu('Profile'); setCouponsLogSubMenu(''); }}
          />
          <SidebarMenuItem
            label="Another Shop"
            icon={<span className="text-lg">🛒</span>}
            isSelected={selectedMenu === 'Another Shop'}
            onClick={() => { setSelectedMenu('Another Shop'); setCouponsLogSubMenu(''); }}
          />
          <SidebarMenuItem
            label="My QR Code"
            icon={<span className="text-lg">📱</span>}
            isSelected={selectedMenu === 'My QR Code'}
            onClick={() => { setSelectedMenu('My QR Code'); setCouponsLogSubMenu(''); }}
          />
        </nav>
        <div className="mt-auto">
          <a onClick={handleLogOut} href="#" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200">
            <LogOutIcon />
            <span>Log Out</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            {selectedMenu === 'Coupons Log' ? couponsLogSubMenu : selectedMenu}
          </h2>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default SponsorDashboard;