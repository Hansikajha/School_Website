import React from "react";
import { FaGraduationCap, FaChalkboardTeacher, FaUserGraduate, FaUsers, FaUserTie, FaBell, FaCalendarAlt, FaFlask, FaPalette, FaGlobe, FaCalculator, FaMusic, FaBookOpen, } from "react-icons/fa";
import Slider from "../components/Slider";
import Introduction from "../components/home/Introduction";
import { Link } from "react-router-dom"

const features = [
  {
    title: "Expert Instruction",
    desc: "Learn from experienced educators dedicated to your success.",
    icon: <FaChalkboardTeacher size={20} />,
  },
  {
    title: "Training Courses",
    desc: "Structured learning designed to build strong academic foundations and practical skills.",
    icon: <FaBookOpen size={20} />,
  },
  {
    title: "Academic Excellence",
    desc: "Achieve your educational goals with our comprehensive programs.",
    icon: <FaGraduationCap size={20} />,
  },
];

const stats = [
  { value: "15k", label: "Happy Customers" },
  { value: "150k", label: "Monthly Visitors" },
  { value: "100+", label: "Courses Available" },
  { value: "50+", label: "Expert Teachers" },
];

const portals = [
  {
    title: "Student Portal",
    desc: "Access your grades, assignments & resources",
    icon: <FaUserGraduate className="text-orange-500 text-2xl" />,
    bg: "bg-orange-100",
  },
  {
    title: "Parent Portal",
    desc: "Track progress & communicate with teachers",
    icon: <FaUsers className="text-teal-500 text-2xl" />,
    bg: "bg-teal-100",
  },
  {
    title: "Teacher Portal",
    desc: "Manage classes, grades & attendance",
    icon: <FaChalkboardTeacher className="text-yellow-500 text-2xl" />,
    bg: "bg-yellow-100",
  },
  {
    title: "Staff Portal",
    desc: "Administrative tools, resources & support",
    icon: <FaUserTie className="text-purple-500 text-2xl" />,
    bg: "bg-purple-100",
  },
];

const announcements = [
  {
    tag: "Admissions",
    status: "New",
    title: "Spring Enrollment Now Open",
    desc: "Register your child for the upcoming spring semester. Limited spots available for all grade levels.",
    date: "Jan 15, 2024"
  },
  {
    tag: "Event",
    status: "New",
    title: "Annual Science Fair",
    desc: "Join us for an exciting showcase of student projects and innovations.",
    date: "Feb 20, 2024",
  },
  {
    tag: "Meeting",
    title: "Parent-Teacher Conference",
    desc: "Schedule your one-on-one meeting with your child's teachers.",
    date: "Feb 5, 2024",
  },
];

const events = [
  { month: "Jan", day: "25", title: "Sports Day", color: "bg-orange-500" },
  { month: "Feb", day: "10", title: "Art Exhibition", color: "bg-teal-500" },
  { month: "Feb", day: "28", title: "Music Concert", color: "bg-purple-500" },
  { month: "Mar", day: "5", title: "Career Day", color: "bg-yellow-500" },
];

const programs = [
  {
    title: "STEM Excellence",
    desc: "Hands-on science, technology, engineering & mathematics curriculum",
    icon: <FaFlask className="text-teal-500 text-xl" />,
    bg: "bg-teal-100",
  },
  {
    title: "Creative Arts",
    desc: "Visual arts, music, drama & creative expression programs",
    icon: <FaPalette className="text-orange-500 text-xl" />,
    bg: "bg-orange-100",
  },
  {
    title: "Languages",
    desc: "English, Spanish, French & Mandarin language programs",
    icon: <FaGlobe className="text-purple-500 text-xl" />,
    bg: "bg-purple-100",
  },
  {
    title: "Mathematics",
    desc: "Advanced math programs from foundational to AP level",
    icon: <FaCalculator className="text-yellow-600 text-xl" />,
    bg: "bg-yellow-100",
  },
  {
    title: "Music & Performing Arts",
    desc: "Orchestra, band, choir & theater productions",
    icon: <FaMusic className="text-blue-500 text-xl" />,
    bg: "bg-blue-100",
  },
  {
    title: "Literature & Writing",
    desc: "Creative writing, literature analysis & communication skills",
    icon: <FaBookOpen className="text-orange-600 text-xl" />,
    bg: "bg-orange-100",
  },
];

const grades = [
  {
    title: "Pre-K",
    age: "3-4 years",
    count: "120",
  },
  {
    title: "Elementary",
    age: "5-10 years",
    count: "850",
  },
  {
    title: "Middle School",
    age: "11-13 years",
    count: "620",
  },
  {
    title: "High School",
    age: "14-18 years",
    count: "910",
  },
];

export default function Home() {
  return (
    <main className="bg-[#F8FAFC] ">

      {/* Hero Section */}
      <Slider />

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-8 -mt-20 relative z-10">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition cursor-pointer"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-500 flex items-center justify-center text-white">
              {item.icon}
            </div>

            <h3 className="font-semibold text-gray-800 mb-2">
              {item.title}
            </h3>

            <hr className="text-red-600 mb-2 w-15 mx-auto border-t-3" />

            <p className="text-sm text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((item, index) => (
              <div key={index}>
                <h3 className="text-5xl font-bold text-red-600">
                  {item.value}
                </h3>
                <p className="text-sm text-gray-900 mt-1 font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portals */}
      <Introduction />

      {/* Announcements */}
      <section className="bg-[#F8FAFC]  py-10">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl font-semibold text-gray-900">
              News & Announcements
            </h2>
            <p className="mt-3 text-gray-500">
              Stay updated with the latest hapenning at XYZ Academy
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left: Announcements */}
            <div className="lg:col-span-2 space-y-6">
              {announcements.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-gray-300 p-6 hover:shadow-md transition duration-300 cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                        <FaBell className="text-red-500" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-600">
                          {item.tag}
                        </span>
                        {item.status && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-teal-100 text-teal-600">
                            {item.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <FaCalendarAlt />
                      {item.date}
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {item.desc}
                  </p>
                </div>
              ))}

              {/* View All */}
              <Link to="/notice">
                <button className="w-full border border-green-800 text-green-800 py-3 rounded-xl font-medium hover:bg-green-800 hover:text-white transition duration-300 flex items-center justify-center gap-2 cursor-pointer">
                  View All Announcements →
                </button>
              </Link>
            </div>

            {/* Right: Upcoming Events */}
            <div className="bg-white rounded-2xl border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-6 text-2xl">
                Upcoming Events
              </h3>

              <div className="space-y-4">
                {events.map((event, index) => (
                  <div key={index} className="flex items-center gap-8">
                    <div
                      className={`w-12 h-12 rounded-xl ${event.color} text-white flex flex-col items-center justify-center leading-tight `}
                    >
                      <span className="text-[10px] uppercase opacity-90">
                        {event.month}
                      </span>
                      <span className="text-sm font-semibold">
                        {event.day}
                      </span>
                    </div>
                    <p className="text-lg text-gray-800">
                      {event.title}
                    </p>
                  </div>
                ))}
              </div>

              <button
                className="mt-6 w-full py-3 rounded-xl text-white font-medium bg-green-800 hover:opacity-90 transition cursor-pointer"
              >
                Full Calander
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Academic Excellence */}
      <section className="bg-[#FFFDF9] py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Badge */}
          <div className="flex justify-center mb-4">
            <span className="px-4 py-1 rounded-full text-sm bg-teal-100 text-teal-600">
              Academic Excellence
            </span>
          </div>

          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-3xl font-semibold text-gray-900">
              Comprehensive Learning Programs
            </h2>
            <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
              Our diverse curriculum is designed to nurture every student's unique
              talents and prepare them for future success.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md transition duration-300 cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${program.bg} flex items-center justify-center mb-5`}
                >
                  {program.icon}
                </div>

                <h className="font-semibold text-gray-900 mb-2">
                  {program.title}
                </h>

                <p className="text-sm text-gray-500">
                  {program.desc}
                </p>
              </div>
            ))}
          </div>
        </div>


      </section>

      {/* Grade Levels */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto rounded-3xl px-8 py-16 bg-red-600">

          {/* Heading */}
          <div className="text-center mb-14 text-white">
            <h2 className="text-3xl font-semibold mb-2">
              Grade Levels We Serve
            </h2>
            <p className="text-white/90">
              From early childhood through high school graduation
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
            {grades.map((grade, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {grade.title}
                </h3>

                <p className="text-sm text-gray-500 mb-4">
                  {grade.age}
                </p>

                <p className="text-3xl font-bold text-red-600">
                  {grade.count}
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  Student
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <Link to="/academics">
              <button className="bg-white text-gray-900 font-medium px-8 py-3 rounded-xl hover:text-red-600 transition flex items-center gap-2 shadow cursor-pointer">
                View Full Curriculum →
              </button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}; 