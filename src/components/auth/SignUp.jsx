import { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <h2 className="text-2xl font-bold text-center">Create Account</h2>
      <p className="text-sm text-gray-500 text-center mb-6">
        Start your educational adventure today
      </p>

      <Input icon={<FaUser />} placeholder="Enter your full name" />
      <Input icon={<FaEnvelope />} placeholder="Enter your email" type="email" />
      <Input
        icon={<FaLock />}
        placeholder="Enter your password"
        type={showPassword ? "text" : "password"}
        rightIcon={showPassword ? <FaEyeSlash /> : <FaEye />}
        onRightIconClick={() => setShowPassword(!showPassword)}
      />
      <Input
        icon={<FaLock />}
        placeholder="Confirm your password"
        type={showConfirmPassword ? "text" : "password"}
        rightIcon={showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
        onRightIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
      />


      <button className="w-full bg-green-800 text-white py-3 rounded-lg font-semibold hover:bg-green-900 transition mt-2">
        Create Account →
      </button>

      <Divider />
      <SocialButton />
    </>
  );
};

const Input = ({ icon, placeholder, rightIcon, type = "text", onRightIconClick }) => (
  <div className="relative mb-4">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
    <input
      type={type}
      className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
      placeholder={placeholder}
    />
    {rightIcon && (
      <span
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
        onClick={onRightIconClick}
      >
        {rightIcon}
      </span>
    )}
  </div>
);

const Divider = () => (
  <div className="flex items-center my-6 text-gray-400 text-sm">
    <div className="flex-1 h-px bg-gray-200" />
    <span className="px-3">OR CONTINUE WITH</span>
    <div className="flex-1 h-px bg-gray-200" />
  </div>
);

const SocialButton = () => (
  <button className="w-full border border-gray-300 py-3 rounded-lg flex items-center justify-center gap-2">
    <FaGoogle /> Google
  </button>
);

export default SignUp;
