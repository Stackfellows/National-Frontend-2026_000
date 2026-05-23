import "aos/dist/aos.css";
import React from "react";
import { ModalProvider } from "./context/ModalContext";
import NotificationModal from "./components/NotificationModal";
import LoginAlertWrapper from "./components/LoginAlertWrapper";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AllCourses from "./pages/AllCourses";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AOSWrapper from "./components/AOSWrapper";
import ApplyNow from "./pages/ApplyNow";
import StudentDashboard from "./pages/StudentDashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import NewsEvents from "./pages/NewsEvents";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Certificate from "./pages/Certificate";
import ContactUs from "./pages/ContactUs";
import Howitswork from "./pages/Howitswork";
import AboutUs from "./pages/AboutUs";
// Removed unused StartupCard import

import FreeLaptops from "./pages/FreeLaptops";
import ApplyB2bCard from "./pages/ApplyB2bCard";
import ApplyB2cCard from "./pages/ApplyB2cCard";
import FreeSolarPanel from "./pages/FreeSolarPanel";
import Admissiontest from "./pages/Admissiontest";
import AdmissionResult from "./pages/AdmissionResult";
import { AuthProvider } from "./context/AuthContext";
import { CoursesProvider } from "./context/CoursesContext";
import ProtectedRoute from "./components/ProtectedRoute";
import BeacomeInstructors from "./pages/BeacomeInstructors";
import FAQs from "./pages/FAQs";
import TermsandCondition from "./pages/TermsandCondition";
import ViewCourse from "./pages/ViewCourse";
// Removed duplicate apply import
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TaleemFinance from "./pages/TaleemFinance";
import ScrollToTop from "./components/ScrollToTop";
import PhysicalAdmission from "./pages/PhysicalAdmission";
import RefundPolicy from "./pages/RefundPolicy";
import B2BPage from "./pages/B2BPage";
import B2CPage from "./pages/B2CPage";
import NationalStartupCard from "./pages/NationalStartupCard";
import ApplyScholarShipCard from "./pages/ApplyScholarShipCard";
import BusinessStartupCard from "./pages/BusinessStartupCard";
import StudentStartupCard from "./pages/StudentStartupCard";
import ApplyBusinessCard from "./pages/ApplyBusinessCard";
import ApplyStudentCard from "./pages/ApplyStudentCard";

function App() {
  return (
    <>
      <ModalProvider>
        <NotificationModal />
        <AuthProvider>
          <CoursesProvider>
            <AOSWrapper>
              <ScrollToTop />
              <Header />
              <LoginAlertWrapper />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route
                  path="/reset-password/:token"
                  element={<ResetPassword />}
                />
                <Route path="/courses" element={<AllCourses />} />
                <Route path="/apply-now" element={<ApplyNow />} />
                <Route path="/news" element={<NewsEvents />} />
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/certificate" element={<Certificate />} />
                <Route path="/contact-us" element={<ContactUs />} />
                <Route path="/howitswork" element={<Howitswork />} />
                <Route path="/startup-card" element={<NationalStartupCard />} />
                <Route path="/startup-card/business" element={<BusinessStartupCard />} />
                <Route path="/startup-card/student" element={<StudentStartupCard />} />
                <Route path="/apply-startup-card/student" element={<ApplyStudentCard />} />
                <Route path="/apply-global-solution/b2b" element={<ApplyB2bCard />} />
                <Route path="/apply-global-solution/b2c" element={<ApplyB2cCard />} />
                {/* Default to scholarship page if parameter doesn't match */}
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/free-laptops" element={<FreeLaptops />} />
                <Route path="/free-solarpanels" element={<FreeSolarPanel />} />
                <Route
                  path="/become-instructors"
                  element={<BeacomeInstructors />}
                />
                <Route path="/terms&policy" element={<TermsandCondition />} />
                <Route path="/course-detail" element={<ViewCourse />} />
                <Route
                  path="/apply-startup-card"
                  element={<ApplyScholarShipCard />}
                />
                <Route
                  path="/apply-startup-card/business"
                  element={<ApplyBusinessCard />}
                />
                <Route
                  path="/apply-startup-card/student"
                  element={<ApplyStudentCard />}
                />

                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/taleem-finance" element={<TaleemFinance />} />
                <Route
                  path="/physical-admission"
                  element={<PhysicalAdmission />}
                />
                <Route path="/b2b" element={<B2BPage />} />
                <Route path="/b2c" element={<B2CPage />} />
                <Route
                  path="/admission-test"
                  element={
                    <ProtectedRoute>
                      <Admissiontest />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admission-result"
                  element={
                    <ProtectedRoute>
                      <AdmissionResult />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/student-dashboard"
                  element={
                    <ProtectedRoute>
                      <StudentDashboard />
                    </ProtectedRoute>
                  }
                />
              </Routes>
              <Footer />
            </AOSWrapper>
          </CoursesProvider>
        </AuthProvider>
      </ModalProvider>
    </>
  );
}

export default App;
