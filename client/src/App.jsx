import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './routes/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Programs from './pages/Programs';
import ProgramDetails from './pages/ProgramDetails';
import Trainers from './pages/Trainers';
import TrainerProfile from './pages/TrainerProfile';
import Schedule from './pages/Schedule';
import Membership from './pages/Membership';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import AddProgram from './pages/admin/AddProgram';
import AddTrainer from './pages/admin/AddTrainer';
import AddSchedule from './pages/admin/AddSchedule';
import NotFound from './pages/NotFound';

function App() {
  return (
    <>
      <Toaster position="bottom-right" richColors />
      <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="programs" element={<Programs />} />
        <Route path="programs/:id" element={<ProgramDetails />} />
        <Route path="trainers" element={<Trainers />} />
        <Route path="trainers/:id" element={<TrainerProfile />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="membership" element={<Membership />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        
        {/* Protected Routes */}
        <Route path="dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        {/* Admin Routes (Placeholder for now) */}
        <Route path="admin/dashboard" element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="admin/add-program" element={
          <ProtectedRoute adminOnly>
            <AddProgram />
          </ProtectedRoute>
        } />
        <Route path="admin/add-trainer" element={
          <ProtectedRoute adminOnly>
            <AddTrainer />
          </ProtectedRoute>
        } />
        <Route path="admin/add-schedule" element={
          <ProtectedRoute adminOnly>
            <AddSchedule />
          </ProtectedRoute>
        } />
        <Route path="admin/edit-program/:id" element={
          <ProtectedRoute adminOnly>
            <AddProgram />
          </ProtectedRoute>
        } />
        <Route path="admin/edit-trainer/:id" element={
          <ProtectedRoute adminOnly>
            <AddTrainer />
          </ProtectedRoute>
        } />
        <Route path="admin/edit-schedule/:id" element={
          <ProtectedRoute adminOnly>
            <AddSchedule />
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<NotFound />} />
      </Route>
      </Routes>
    </>
  );
}

export default App;
