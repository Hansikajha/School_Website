import { FaGraduationCap, FaSearch, FaBell, FaExclamationTriangle, FaCalendarAlt, FaBook, FaListUl } from "react-icons/fa";

export default function HeroN() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-[#013c00] text-white px-8 py-12 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 p-3 rounded-xl">
            <FaGraduationCap className="text-2xl" />
          </div>
          <span className="font-semibold text-lg">Westfield Academy</span>
        </div>

        <h1 className="text-4xl font-bold mb-3">Notice Board</h1>
        <p className="max-w-2xl text-teal-100">
          Stay updated with the latest announcements, events, and important
          information from our school community.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="px-8 mt-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row md:items-center gap-4 justify-between border border-gray-300">
          {/* Search */}
          <div className="relative w-full md:max-w-sm">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notices..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <FilterButton active icon={<FaListUl />} label="All Notices" />
            <FilterButton icon={<FaExclamationTriangle />} label="Urgent" />
            <FilterButton icon={<FaCalendarAlt />} label="Events" />
            <FilterButton icon={<FaBook />} label="Academic" />
            <FilterButton icon={<FaBell />} label="General" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterButton({ icon, label, active }) {
  return (
    <button
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition
        ${
          active
            ? "bg-green-800 text-white border-green-800"
            : "bg-white text-gray-700 border-gray-200 hover:bg-teal-50"
        }
      `}
    >
      {icon}
      {label}
    </button>
  );
}
