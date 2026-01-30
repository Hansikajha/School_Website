import { FaChild, FaSchool, FaGraduationCap, FaPalette, FaMicroscope, FaUniversity, FaCheckCircle, FaArrowRight } from "react-icons/fa"

export default function GradeLevels() {
  return (
    <section className="bg-green-50 py-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block mb-3 px-4 py-1 rounded-full bg-green-600 text-white text-sm">
            Grade Levels
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Education for Every Stage
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Tailored programs for each developmental stage, ensuring students
            thrive academically and personally.
          </p>
        </div>

        {/* Elementary */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <GradeCard
            icon={FaChild}
            title="Elementary School"
            grade="Kindergarten - Grade 5"
            age="Ages 5-11"
            desc="Building strong foundations in literacy, numeracy, and social skills through play-based and inquiry-driven learning."
            points={[
              "Small class sizes (15:1 ratio)",
              "Enrichment programs",
              "Dedicated homeroom teachers",
              "After-school activities",
            ]}
          />
          <IconBox icon={FaPalette} />
        </div>

        {/* Middle */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <IconBox icon={FaMicroscope} />
          <GradeCard
            icon={FaSchool}
            title="Middle School"
            grade="Grade 6 - Grade 8"
            age="Ages 11-14"
            desc="Transitioning students to more complex subjects while supporting their social-emotional development."
            points={[
              "Departmentalized teaching",
              "Club activities",
              "Advisory program",
              "Leadership opportunities",
            ]}
          />
        </div>

        {/* High */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <GradeCard
            icon={FaGraduationCap}
            title="High School"
            grade="Grade 9 - Grade 12"
            age="Ages 14-18"
            desc="Rigorous college-preparatory curriculum with Advanced Placement courses and career exploration."
            points={[
              "AP & Honors courses",
              "Internship programs",
              "College counseling",
              "Varsity athletics",
            ]}
          />
          <IconBox icon={FaUniversity} />
        </div>
      </div>
    </section>
  )
}

/* ===== Components ===== */

function GradeCard({ icon: Icon, title, grade, age, desc, points }) {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-300 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-green-600 text-white">
          <Icon />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-green-600 font-medium">
            {grade}
          </p>
          <p className="text-xs text-gray-500">{age}</p>
        </div>
      </div>

      <p className="mt-5 text-gray-600">{desc}</p>

      <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
        {points.map((p, i) => (
          <li key={i} className="flex items-center gap-2 text-gray-700">
            <FaCheckCircle className="text-green-600" />
            {p}
          </li>
        ))}
      </ul>

      <button className="mt-6 inline-flex items-center gap-2 px-4 py-2 border border-green-600 text-green-700 rounded-lg text-sm hover:bg-green-50 transition">
        Learn More <FaArrowRight />
      </button>
    </div>
  )
}

function IconBox({ icon: Icon }) {
  return (
    <div className="bg-green-200/70 rounded-2xl h-64 flex items-center justify-center text-green-700 text-6xl">
      <Icon />
    </div>
  )
}
