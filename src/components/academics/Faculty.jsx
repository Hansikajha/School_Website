import { FaUserGraduate, FaAward, FaStar } from "react-icons/fa"
import { MdGroups } from "react-icons/md"

const Faculty = () => {
  const stats = [
    { icon: FaUserGraduate, value: "120+", label: "Faculty Members" },
    { icon: FaAward, value: "85%", label: "Advanced Degrees" },
    { icon: MdGroups, value: "10:1", label: "Student-Teacher Ratio" },
    { icon: FaStar, value: "4.9", label: "Average Rating" },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm mb-4">
          Our Teachers
        </span>

        <h2 className="text-4xl font-bold mb-3">Expert Faculty</h2>
        <p className="text-gray-600 mb-12">
          Dedicated educators committed to inspiring and guiding students toward academic success.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-green-50 rounded-xl p-6 text-center"
            >
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-green-600 text-white rounded-lg mb-4">
                <item.icon size={22} />
              </div>

              <h3 className="text-2xl font-bold">{item.value}</h3>
              <p className="text-gray-600 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faculty
