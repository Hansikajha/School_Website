import { FaCalculator, FaFlask, FaPenNib, FaGlobe, FaLaptopCode, FaPalette, FaMusic, FaDumbbell } from "react-icons/fa"

const programs = [
  {
    title: "Mathematics",
    desc: "From algebra to calculus, our math curriculum builds strong analytical and problem-solving skills.",
    icon: FaCalculator,
    tags: ["Algebra", "Geometry", "Calculus", "Statistics"],
  },
  {
    title: "Sciences",
    desc: "Hands-on laboratory experiences in biology, chemistry, and physics spark scientific curiosity.",
    icon: FaFlask,
    tags: ["Biology", "Chemistry", "Physics", "Environmental Science"],
  },
  {
    title: "Language Arts",
    desc: "Comprehensive reading, writing, and communication skills for effective expression.",
    icon: FaPenNib,
    tags: ["Literature", "Creative Writing", "Grammar", "Public Speaking"],
  },
  {
    title: "Social Studies",
    desc: "Understanding history, geography, and civics to become informed global citizens.",
    icon: FaGlobe,
    tags: ["World History", "Geography", "Economics", "Civics"],
  },
  {
    title: "Technology",
    desc: "Digital literacy and computer science skills for the modern world.",
    icon: FaLaptopCode,
    tags: ["Computer Science", "Digital Arts", "Robotics", "Web Design"],
  },
  {
    title: "Arts",
    desc: "Creative expression through visual arts, music, and performing arts.",
    icon: FaPalette,
    tags: ["Visual Arts", "Drama", "Music Theory", "Art History"],
  },
  {
    title: "Music",
    desc: "Instrumental and vocal programs developing musical talent and appreciation.",
    icon: FaMusic,
    tags: ["Band", "Choir", "Orchestra", "Music Production"],
  },
  {
    title: "Physical Education",
    desc: "Promoting fitness, teamwork, and healthy lifestyle habits.",
    icon: FaDumbbell,
    tags: ["Athletics", "Health", "Fitness", "Team Sports"],
  },
]

const ProgramCard = ({ icon: Icon, title, desc, tags }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-300 p-6 text-left hover:shadow-lg transition">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-green-100 text-green-700 mb-4">
        <Icon size={20} />
      </div>

      <h3 className="font-semibold text-lg text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span
            key={i}
            className="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Programs() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <span className="inline-block mb-3 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm">
          Our Curriculum
        </span>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Academic Programs
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
          A well-rounded education with diverse subject areas designed to nurture
          every student's unique talents and interests.
        </p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((p, i) => (
            <ProgramCard key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}
