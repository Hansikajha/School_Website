import { FaGraduationCap, FaBook, FaUserTie, FaChartLine } from "react-icons/fa";

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#f2fbf6]">
      
      {/* Left Section */}
      <div className="hidden lg:flex flex-col justify-center px-20 bg-gradient-to-b from-green-800 to-green-900 text-white relative overflow-hidden">
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-white/20 p-3 rounded-lg">
            <FaGraduationCap size={22} />
          </div>
          <h2 className="text-xl font-semibold">EduSchool</h2>
        </div>

        <h1 className="text-4xl font-bold leading-tight">
          Empowering Minds,<br />Shaping Futures
        </h1>
        <p className="mt-4 text-green-100 max-w-md">
          Join our community of learners and unlock your full potential with world-class education.
        </p>

        <div className="mt-10 space-y-6">
          <Feature icon={<FaBook />} title="Rich Curriculum" desc="Access comprehensive learning materials" />
          <Feature icon={<FaUserTie />} title="Expert Teachers" desc="Learn from experienced educators" />
          <Feature icon={<FaChartLine />} title="Track Progress" desc="Monitor achievements and growth" />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center p-6">
        {children}
      </div>
    </div>
  );
};

const Feature = ({ icon, title, desc }) => (
  <div className="flex items-start gap-4">
    <div className="bg-white/20 p-3 rounded-lg">{icon}</div>
    <div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-green-100">{desc}</p>
    </div>
  </div>
);

export default AuthLayout;
