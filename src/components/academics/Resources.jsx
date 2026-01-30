import { FaFlask, FaMusic, FaLeaf, FaBook } from "react-icons/fa"
import { MdComputer, MdSupport } from "react-icons/md"

const Resources = () => {
  const resources = [
    {
      icon: FaBook,
      title: "Library & Media Center",
      desc: "Over 50,000 books, digital resources, and quiet study spaces.",
      items: ["Study Rooms", "Digital Databases", "Online Catalog"],
    },
    {
      icon: FaFlask,
      title: "Science Laboratories",
      desc: "State-of-the-art labs for biology, chemistry, and physics.",
      items: ["Modern Equipment", "Research Facilities", "Virtual Labs"],
    },
    {
      icon: MdComputer,
      title: "Computer Labs",
      desc: "Latest hardware and software for digital learning.",
      items: ["200+ Computers", "Programming Tools", "3D Printers"],
    },
    {
      icon: FaMusic,
      title: "Music & Arts Studios",
      desc: "Professional studios for practice and creativity.",
      items: ["Recording Studio", "Practice Rooms", "Exhibition Space"],
    },
    {
      icon: FaLeaf,
      title: "Outdoor Learning Spaces",
      desc: "Gardens and outdoor classrooms for environmental education.",
      items: ["School Garden", "Nature Trail", "Weather Station"],
    },
    {
      icon: MdSupport,
      title: "Learning Support Center",
      desc: "Tutoring, workshops, and academic counseling.",
      items: ["Peer Tutoring", "Study Groups", "Test Prep"],
    },
  ]

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm mb-4">
          Learning Facilities
        </span>

        <h2 className="text-4xl font-bold mb-3">Academic Resources</h2>
        <p className="text-gray-600 mb-12">
          World-class facilities and resources to support student learning and discovery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-left hover:shadow-lg">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 text-green-700 rounded-lg mb-4">
                <res.icon size={22} />
              </div>

              <h3 className="text-lg font-semibold mb-2">{res.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{res.desc}</p>

              <ul className="grid grid-cols-2 gap-2 text-sm text-green-700">
                {res.items.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Resources
