const timelineData = [
  {
    year: "1952",
    text: "Founded by Dr. Eleanor Greenwood with 50 students",
  },
  {
    year: "1975",
    text: "Expanded campus with new science and arts buildings",
  },
  {
    year: "1998",
    text: "Launched international exchange program",
  },
  {
    year: "2015",
    text: "Opened state-of-the-art STEM Innovation Center",
  },
  {
    year: "2024",
    text: "Celebrating 70+ years of academic excellence",
  },
];

const History = () => {
  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Center line */}
      <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-300 -translate-x-1/2"></div>

      <div className="space-y-16">
        {timelineData.map((item, index) => (
          <div
            key={index}
            className={`relative flex items-center ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            {/* Dot */}
            <div className="absolute left-1/2 w-3 h-3 bg-green-700 rounded-full -translate-x-1/2 z-10"></div>

            {/* Card */}
            <div
              className={`bg-amber-50 shadow-md rounded-md p-4 w-72 ${
                index % 2 === 0 ? "mr-auto pr-8 text-right" : "ml-auto pl-8"
              }`}
            >
              <h4 className="font-semibold text-amber-600">{item.year}</h4>
              <p className="text-sm text-gray-700">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
