import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isFilled = username.trim() !== "" && password.trim() !== "";

  const handleClear = () => {
    setUsername("");
    setPassword("");
    setError("");
  };

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      setError("Invalid Login Name or Password");
      return;
    }

    setError("");

    // Later we'll call the backend API here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl">

        {/* Avatar */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0f6e56] sm:h-24 sm:w-24">
            <span className="text-xl font-bold tracking-wide text-white sm:text-2xl">
              DPL
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-1 text-center text-xl font-bold text-[#3a3a3a] sm:text-2xl">
          Authentication - Login
        </h1>

        {error && (
          <p className="mb-6 text-center text-base font-bold italic text-orange-600 sm:text-lg">
            * {error}
          </p>
        )}
    <br />
        <div className="space-y-5">
          {/* Username */}
          <div>
            <input
              type="text"
              placeholder="Login Name"
              value={username}
              onChange={(e) =>{
                setUsername(e.target.value);
                setError("");
              }}
              className="w-full rounded-full px-5 py-3 text-gray-700 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-[#0f6e56]/40 sm:px-6 sm:py-3.5"
              style={{
                background:
                  "linear-gradient(180deg,#dde1e4 0%,#eef1f3 45%,#fbfcfd 100%)",
                boxShadow:
                  "inset 0 2px 4px rgba(0,0,0,0.15), inset 0 -1px 1px rgba(255,255,255,0.6)",
              }}
            />
          </div>

          {/* Password */}
          <div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full rounded-full px-5 py-3 pr-12 text-gray-700 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-[#0f6e56]/40 sm:px-6 sm:py-3.5"
                style={{
                  background:
                    "linear-gradient(180deg,#dde1e4 0%,#eef1f3 45%,#fbfcfd 100%)",
                  boxShadow:
                    "inset 0 2px 4px rgba(0,0,0,0.15), inset 0 -1px 1px rgba(255,255,255,0.6)",
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#0f6e56]"
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleLogin}
              className={`w-full rounded-full px-8 py-3 font-medium text-white transition sm:w-auto ${
                isFilled
                  ? "bg-[#0f6e56] hover:bg-[#0c5946]"
                  : "bg-[#5f9a92] hover:bg-[#557d75]"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="w-full rounded-full bg-[#0f6e56] px-8 py-3 font-medium text-white transition hover:bg-[#0c5946] sm:w-auto"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;