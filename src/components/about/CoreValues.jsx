import {
  FaAward,
  FaHeart,
  FaUsers,
  FaLightbulb,
  FaBookOpen,
  FaGlobe,
} from "react-icons/fa";

const values = [
  {
    title: "Excellence",
    desc: "Striving for the highest standards in all academic and personal endeavors.",
    icon: FaAward,
  },
  {
    title: "Integrity",
    desc: "Acting with honesty, ethics, and moral courage in every situation.",
    icon: FaHeart,
  },
  {
    title: "Community",
    desc: "Fostering a supportive environment where everyone belongs and thrives.",
    icon: FaUsers,
  },
  {
    title: "Innovation",
    desc: "Embracing creativity and forward-thinking approaches to learning.",
    icon: FaLightbulb,
  },
  {
    title: "Curiosity",
    desc: "Encouraging a lifelong love of learning and intellectual exploration.",
    icon: FaBookOpen,
  },
  {
    title: "Global Citizenship",
    desc: "Preparing students to contribute positively to our interconnected world.",
    icon: FaGlobe,
  },
];

const CoreValues = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold">Our Core Values</h2>
        <div className="w-12 h-1 bg-red-600 mx-auto my-4"></div>

        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          These guiding principles shape everything we do and define who we are
          as a community.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((item, i) => (
            <div
              key={i}
              className="bg-amber-50/50 p-6 rounded-xl shadow-sm text-left"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-md bg-green-100 text-green-700 mb-4">
                <item.icon size={18} />
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
