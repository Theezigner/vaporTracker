import React, { useCallback } from "react";

const COLORS = {
  softBlack: "#1F2937",
  fadedText: "#6B7280",
  paleMauve: "#F3F4F6",
  electricPink: "#EC4899",
  lightPurple: "#A855F7",
  dreamCyan: "#06B6D4",
};

export interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const onLogin = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();
      setTimeout(() => {
        onLoginSuccess();
      }, 500);
    },
    [onLoginSuccess]
  );

  return (
    <div className="flex items-center justify-center min-h-[70vh] p-4">
      <form
        onSubmit={onLogin}
        className="p-8 md:p-12 w-full max-w-sm sm:max-w-md border border-fuchsia-400 rounded-xl shadow-2xl shadow-fuchsia-300/50 bg-white"
      >
        <h2
          className="text-3xl font-extrabold text-center mb-6 md:mb-8 tracking-wider"
          style={{ color: COLORS.softBlack }}
        >
          ACCESS TERMINAL
        </h2>

        <div className="mb-6">
          <label
            htmlFor="username"
            className="block text-sm font-medium mb-2"
            style={{ color: COLORS.fadedText }}
          >
            USERNAME
          </label>
          <input
            type="text"
            id="username"
            defaultValue="Enter Username"
            required
            className={`w-full p-3 rounded-lg bg-gray-50 border border-gray-300 text-lg shadow-inner text-gray-300
                        placeholder-gray-400 focus:border-fuchsia-500 outline-none transition-colors duration-300`}
            placeholder="Enter Username"
          />
        </div>

        <div className="mb-8">
          <label
            htmlFor="password"
            className="block text-sm font-medium mb-2"
            style={{ color: COLORS.fadedText }}
          >
            PASSWORD
          </label>
          <input
            type="password"
            id="password"
            defaultValue="Enter Password"
            required
            className={`w-full p-3 rounded-lg bg-gray-50 border border-gray-300 text-lg shadow-inner text-gray-300
                        focus:border-fuchsia-500 outline-none transition-colors duration-300`}
            placeholder="Enter Password"
          />
        </div>

        <button
          type="submit"
          className={`w-full text-lg sm:text-xl font-bold uppercase tracking-widest px-6 py-3 rounded-full 
                      transition-all duration-300 transform text-white shadow-xl shadow-fuchsia-500/50 
                      hover:shadow-2xl hover:shadow-fuchsia-600/70 hover:scale-[1.01] 
                      bg-gradient-to-r from-fuchsia-500 to-purple-500`}
        >
          LOG IN
        </button>

        <p className="mt-6 text-center text-sm">
          <span className="text-gray-500">
            Need to initialize a new profile?
          </span>
          <a
            href="#"
            className={`ml-2 hover:underline transition-colors duration-200 font-semibold text-cyan-500 hover:text-fuchsia-600`}
          >
            Create Account
          </a>
        </p>
      </form>
    </div>
  );
};

export default LoginScreen;
