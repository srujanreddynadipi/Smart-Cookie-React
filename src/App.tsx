// src/App.tsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Footer } from './components/Footer';
import { RewardsPage } from './pages/RewardsPage';
import { TeamPage } from './pages/TeamPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProductsPage } from './pages/ProductsPage';
import { SponsorsPage } from './pages/SponsorsPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { ScrollToTop } from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import { AicteFeedbackPage } from './pages/AicteFeedbackPage';
import { PointsPage } from './pages/PointsPage';
import { ClubPage } from './pages/ClubPage';
import SchoolDashboard from './pages/school/SchoolDashboard';




// import { SponsorDashboard } from './pages/Sponsor/SponsorDashboard';

import SponsorDashboard from './pages/Sponsor/SponsorDashboard';

//import Clubs from './components/Clubs.jsx';
// If the file is named StudentJoinClub.tsx, ensure it exists at ./pages/StudentJoinClub.tsx
// If the file is named differently (e.g., StudentJoinClubPage.tsx), update the import path accordingly:
// import StudentJoinClub from './pages/StudentJoinClubPage';
// If your file is named StudentJoinClub.tsx:
// Update the import path to match the actual filename and extension
// For example, if your file is StudentJoinClub.jsx:
//import StudentJoinClub from './pages/StudentJoinClub.tsx';
// Or if your file is StudentJoinClub.tsx:
// import StudentJoinClub from './pages/StudentJoinClub.tsx';
// Or if your file is StudentJoinClubPage.tsx:
// import StudentJoinClub from './pages/StudentJoinClubPage';

// If your file is named StudentJoinClubPage.tsx, use:
// import StudentJoinClub from './pages/StudentJoinClubPage';

// If your file is named StudentJoinClub.jsx, use:
// import StudentJoinClub from './pages/StudentJoinClub.jsx';

//const TypedClubs = Clubs as React.FC;

const App: React.FC = () => {
  return (
    <div className="root">
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          {/* <Analytics /> */}
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/rewards" element={<RewardsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute userType='admin'>
                    <AdminPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/aicte-feedback" 
                element={
                  <ProtectedRoute>
                    <AicteFeedbackPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/points/*" 
                element={
                  <ProtectedRoute>
                    <PointsPage />
                  </ProtectedRoute>
                } 
              />
              <Route path='/sponsor-dashboard'element={<ProtectedRoute>
                    <SponsorDashboard/>
                  </ProtectedRoute>}/>
              <Route path="/points/soft-rewards" element={<PointsPage />} />
              <Route path="/points/self-motivation" element={<PointsPage />} />
              <Route path="/points/purchase-points" element={<PointsPage />} />
              <Route path="/club/my-club" element={<ClubPage />} />
              <Route path="/club/join" element={<ClubPage />} />
              <Route path="/club/add" element={<ClubPage />} />
              <Route path="/club/add-event" element={<ClubPage />} />
              <Route path="/club/event" element={<ClubPage />} />
              <Route path="/club/events" element={<ClubPage />} />

              <Route path='/school/schoolDashboard' element={<SchoolDashboard />} />
          

            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </div>
  );
};

export default App;