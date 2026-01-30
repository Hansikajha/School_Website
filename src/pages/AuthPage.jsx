import { useState } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import ToggleTabs from "../components/auth/ToggleTabs";
import SignIn from "../components/auth/SignIn";
import SignUp from "../components/auth/SignUp";

const AuthPage = () => {
  const [active, setActive] = useState("signin");

  return (
    <AuthLayout>
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        <ToggleTabs active={active} setActive={setActive} />
        {active === "signin" ? <SignIn /> : <SignUp />}
      </div>
    </AuthLayout>
  );
};

export default AuthPage;
