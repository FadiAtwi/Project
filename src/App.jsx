import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { BookingProvider } from './context/BookingContext';
import AboutPage from './pages/AboutPage';
import { ClassesPage, ClassPage } from './pages/ClassesPage';
import ContactPage from './pages/ContactPage';
import FirstVisitPage from './pages/FirstVisitPage';
import HomePage from './pages/HomePage';
import MembershipsPage from './pages/MembershipsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectResearchPage from './pages/ProjectResearchPage';
import SchedulePage from './pages/SchedulePage';
import { ServicesPage, CoachingPage } from './pages/ServicesPage';
import SpacePage from './pages/SpacePage';

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="club/:spaceId" element={<SpacePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="coaching" element={<CoachingPage />} />
            <Route path="classes" element={<ClassesPage />} />
            <Route path="classes/:classId" element={<ClassPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="memberships" element={<MembershipsPage />} />
            <Route path="first-visit" element={<FirstVisitPage />} />
            <Route path="my-bookings" element={<MyBookingsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="project-research" element={<ProjectResearchPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}

