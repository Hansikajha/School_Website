import { FaExclamationTriangle, FaCalendarAlt, FaBook, FaBell } from "react-icons/fa";

const notices = [
  {
    id: 1,
    type: "Urgent",
    title: "School Closed - Winter Break",
    description:
      "Please note that the school will be closed from January 20th to February 3rd for winter break. Classes will resume on February 4th. Wishing all students and families a restful holiday!",
    postedBy: "Principal Johnson",
    date: "Jan 15, 2026",
  },
  {
    id: 2,
    type: "Events",
    title: "Annual Science Fair Registration Open",
    description:
      "Registration for the 2026 Annual Science Fair is now open! Students from grades 6-12 are encouraged to participate. Submit your project proposals by February 28th.",
    postedBy: "Science Department",
    date: "Jan 14, 2026",
  },
  {
    id: 3,
    type: "Academic",
    title: "Mid-Term Examination Schedule",
    description:
      "The mid-term examinations for all grades will commence from February 15th. Detailed timetables have been shared via email.",
    postedBy: "Academic Office",
    date: "Jan 12, 2026",
  },
  {
    id: 4,
    type: "General",
    title: "New Library Hours",
    description:
      "Starting next week, the school library will have extended hours on weekdays. New timings: Monday to Friday, 7:30 AM - 6:00 PM.",
    postedBy: "Library Staff",
    date: "Jan 10, 2026",
  },
  {
    id: 5,
    type: "Events",
    title: "Parent-Teacher Conference",
    description:
      "The quarterly parent-teacher conference is scheduled for January 25th from 2:00 PM to 6:00 PM.",
    postedBy: "Principal Johnson",
    date: "Jan 8, 2026",
  },
  {
    id: 6,
    type: "Urgent",
    title: "Sports Day Postponed",
    description:
      "Due to unforeseen weather conditions, the Annual Sports Day has been postponed to February 8th.",
    postedBy: "Sports Department",
    date: "Jan 6, 2026",
  },
];

export default function NoticeCards() {
  return (
    <div className="px-8 py-10">
      <p className="text-sm text-gray-500 mb-4">
        Showing <span className="font-medium">{notices.length}</span> notices
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </div>
    </div>
  );
}

function NoticeCard({ notice }) {
  const badgeStyles = {
    Urgent: "bg-red-100 text-red-600",
    Events: "bg-purple-100 text-purple-600",
    Academic: "bg-blue-100 text-blue-600",
    General: "bg-green-100 text-green-600",
  };

  const icons = {
    Urgent: <FaExclamationTriangle />,
    Events: <FaCalendarAlt />,
    Academic: <FaBook />,
    General: <FaBell />,
  };

  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      {/* Top row */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full ${badgeStyles[notice.type]}`}
        >
          {icons[notice.type]}
          {notice.type}
        </span>

        <span className="text-xs text-gray-400">{notice.date}</span>
      </div>

      {/* Content */}
      <h3 className="font-semibold text-lg mb-2">{notice.title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-4">
        {notice.description}
      </p>

      {/* Footer */}
      <p className="text-xs text-gray-500">
        Posted by: <span className="font-medium">{notice.postedBy}</span>
      </p>
    </div>
  );
}
