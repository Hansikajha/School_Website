import { FaGraduationCap, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function GetInTouch() {
  return (
    <section className="w-full">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-green-700 via-green-800 to-green-900 text-white py-24 px-6 overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[size:24px_24px]" />

        <div className="relative max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-white/15 px-4 py-1.5 rounded-full text-sm mb-6">
            <FaGraduationCap />
            XYZ Academy
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get in Touch
          </h1>

          <p className="text-green-100 max-w-2xl mx-auto text-lg">
            We're here to answer your questions about admissions, programs,
            and everything else. Reach out and let's start a conversation.
          </p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="max-w-6xl mx-auto px-6 mt-16 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <InfoCard
            icon={<FaMapMarkerAlt />}
            title="Our Location"
            lines={[
              "123 Education Lane",
              "Springfield, ST 12345",
            ]}
          />

          <InfoCard
            icon={<FaPhoneAlt />}
            title="Phone Number"
            lines={[
              "Main: (555) 123-4567",
              "Admissions: (555) 123-4568",
            ]}
          />

          <InfoCard
            icon={<FaEnvelope />}
            title="Email Address"
            lines={[
              "info@greenvalleyschool.edu",
              "admissions@greenvalleyschool.edu",
            ]}
          />

          <InfoCard
            icon={<FaClock />}
            title="Office Hours"
            lines={[
              "Mon - Fri: 7:30 AM - 4:00 PM",
              "Sat: 9:00 AM - 12:00 PM",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, lines }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-300 shadow-sm p-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg">
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-100 text-green-700 mb-4 text-xl">
        {icon}
      </div>

      <h3 className="font-semibold text-lg mb-2">{title}</h3>

      <div className="text-sm text-gray-600 space-y-1">
        {lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}
