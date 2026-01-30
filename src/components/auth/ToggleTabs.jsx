

const ToggleTabs = ({ active, setActive }) => {
  return (
    <div className="bg-gray-100 p-1 rounded-lg flex mb-6">
      {["signin", "signup"].map(tab => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
            active === tab
              ? "bg-white shadow text-green-700"
              : "text-gray-500"
          }`}
        >
          {tab === "signin" ? "Sign In" : "Sign Up"}
        </button>
      ))}
    </div>
  );
};

export default ToggleTabs;
