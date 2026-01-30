import { FaTrophy, FaAward, FaStar, FaChartLine } from "react-icons/fa"

const Achievements = () => {
  const stats = [
    {
      icon: FaTrophy,
      value: "95%",
      title: "College Acceptance Rate",
      desc: "Students accepted to top universities",
    },
    {
      icon: FaAward,
      value: "150+",
      title: "Academic Awards",
      desc: "Regional and national recognitions",
    },
    {
      icon: FaStar,
      value: "4.2",
      title: "Average GPA",
      desc: "School-wide academic excellence",
    },
    {
      icon: FaChartLine,
      value: "Top 10%",
      title: "State Ranking",
      desc: "Among all schools in the state",
    },
  ]

  const testimonials = [
    {
      name: "Alex Johnson",
      class: "Class of 2023 · Stanford University",
      quote:
        "The rigorous curriculum prepared me exceptionally well for college. I felt confident on day one.",
      initials: "AJ",
    },
    {
      name: "Maria Santos",
      class: "Class of 2024 · MIT",
      quote:
        "The teachers here truly care about each student's success. They go above and beyond.",
      initials: "MS",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-green-600 to-green-500 text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm mb-4">
          Our Success
        </span>

        <h2 className="text-4xl font-bold mb-4">Academic Achievements</h2>
        <p className="max-w-2xl mx-auto text-white/90 mb-12">
          Our students consistently excel in academics, earning recognition at
          local, regional, and national levels.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur rounded-xl p-6"
            >
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-white/20 rounded-lg mb-4">
                <item.icon size={22} />
              </div>

              <h3 className="text-3xl font-bold">{item.value}</h3>
              <p className="font-medium mt-1">{item.title}</p>
              <p className="text-sm text-white/80 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur rounded-xl p-6 text-left"
            >
              <div className="flex text-yellow-400 mb-3">
                ★★★★★
              </div>

              <p className="italic text-white/90 mb-6">“{t.quote}”</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-semibold">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-white/80">{t.class}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
