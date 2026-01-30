import {
  FaGraduationCap,
  FaFlask,
  FaPalette,
  FaTrophy,
  FaMusic,
  FaUserFriends,
} from "react-icons/fa";

const stats = [
  {
    value: "98%",
    title: "Academic Excellence",
    desc: "College acceptance rate with students attending top universities worldwide",
    icon: FaGraduationCap,
  },
  {
    value: "15+",
    title: "STEM Innovation",
    desc: "Advanced labs and maker spaces for hands-on scientific exploration",
    icon: FaFlask,
  },
  {
    value: "30+",
    title: "Arts & Creativity",
    desc: "Programs in visual arts, theater, dance, and creative writing",
    icon: FaPalette,
  },
  {
    value: "25",
    title: "Athletics",
    desc: "Varsity sports teams with championship-winning traditions",
    icon: FaTrophy,
  },
  {
    value: "4",
    title: "Performing Arts",
    desc: "Award-winning orchestras, bands, and vocal ensembles",
    icon: FaMusic,
  },
  {
    value: "12:1",
    title: "Student-Teacher Ratio",
    desc: "Personalized attention ensuring every student is seen and supported",
    icon: FaUserFriends,
  },
];

const WhyChoose = () => {
  return (
    <section className="py-20 bg-amber-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold">
          Why Choose Greenwood
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mt-4 mb-12">
          Discover what makes our school a place where students thrive
          academically, creatively, and personally.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((item, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-xl shadow-sm"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-green-800 text-white mx-auto mb-4">
                <item.icon size={22} />
              </div>

              <h3 className="text-2xl font-bold text-amber-500">
                {item.value}
              </h3>
              <h4 className="font-semibold mt-2 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
