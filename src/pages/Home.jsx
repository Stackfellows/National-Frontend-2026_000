import React from "react";
import Awairness from "../components/Awairness";
import DigitalPunjab from "../components/DigitalPunjab";
import Hero from "../components/Hero";
// import CoursesCategory from "../components/CoursesCategory";
import Courses from "../components/Courses";
import Instructors from "../components/Instructors";
import ApplicationSteps from "../components/ApplicationSteps";
import Testimonials from "../components/Testimonials";
import Opportunities from "../components/Opportunities";
import SolutionsHighlight from "../components/SolutionsHighlight";
import Ourpartner from "../components/Ourpartners";
import StatCounter from "../components/StatsCounter";
import ScholarshipModal from "../components/ScholarshipModal";
import Notificationbar from "../components/Notificationbar";
import StudentImpact from "../components/StudentImpact";
import StartupShowcase from "../components/StartupShowcase";

const Home = () => {
  return (
    <>
      <ScholarshipModal />
      <Hero />
      <Notificationbar />
      <StartupShowcase />
      <DigitalPunjab />
      <StudentImpact />
      <Opportunities />
      <SolutionsHighlight />
      <Awairness />
      {/* <CoursesCategory /> */}
      <Courses />
      <Instructors />
      <ApplicationSteps />
      <Testimonials />
      <StatCounter />
      <Ourpartner />
    </>
  );
};

export default Home;
