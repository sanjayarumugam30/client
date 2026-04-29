import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import DashboardHome from '../features/dashboard/DashboardHome';
import MyCard from '../features/dashboard/MyCard';
import EditProfile from '../features/dashboard/EditProfile';
import Analytics from '../features/dashboard/Analytics';
import ResumeManager from '../features/dashboard/ResumeManager';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <Routes>
        <Route index element={<DashboardHome />} />
        <Route path="my-card" element={<MyCard />} />
        <Route path="edit-profile" element={<EditProfile />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="resume" element={<ResumeManager />} />
        {/* Other routes will be added here */}
      </Routes>
    </DashboardLayout>
  );
};

export default Dashboard;
