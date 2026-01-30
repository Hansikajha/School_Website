import { FaBook, FaUserGraduate, FaStar } from "react-icons/fa"

const StatCard = ({ Icon, value, label }) => {
  return (
    <div className="bg-white/10 border border-white/20 rounded-xl py-6">
      <Icon className="mx-auto mb-3 text-2xl" />
      <h3 className="text-2xl font-bold">{value}</h3>
      <p className="text-sm text-white/80">{label}</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative bg-green-700 text-white py-28">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/20 text-sm">
          Excellence in Education
        </span>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Academic Excellence <br /> Shaping Future Leaders
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-white/90">
          Our comprehensive curriculum combines rigorous academics with
          innovative teaching methods, preparing students for success in higher
          education and beyond.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatCard Icon={FaBook} value="50+" label="Courses Offered" />
          <StatCard Icon={FaUserGraduate} value="98%" label="Graduation Rate" />
          <StatCard Icon={FaStar} value="A+" label="School Rating" />
        </div>
      </div>

      {/* Curve bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 500 50" preserveAspectRatio="none" className="w-full h-16 fill-white">
          <path d="M0,0 C150,40 350,40 500,0 L500,50 L0,50 Z" />
        </svg>
      </div>
    </section>
  )
}
