import { useState } from "react";
import { validateEmail, validatePassword } from "../utils/validations";
import { Button } from "flowbite-react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }

  function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
  }

  // ✅ FIXED
  function handleEmailBlur() {
    if (validateEmail(email)) {
      setEmailError("");
    } else {
      setEmailError("Invalid email format");
    }
  }

  // ✅ FIXED
  function handlePasswordBlur() {
    if (validatePassword(password)) {
      setPasswordError("");
    } else {
      setPasswordError("Invalid password format");
    }
  }

  function handleLogin() {
    alert(`Login successful! ${email} ${password}`);
  }

  return (
    <div className="flex flex-col gap-4 w-[400px] mx-auto items-center justify-center h-screen">
      
      
      <div className="w-full">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}  
          className={`${
            emailError ? "bg-red-200" : "bg-gray-50"
          } border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
          placeholder="name@company.com"
        />
        {emailError && (
          <p className="text-sm italic text-red-500">{emailError}</p>
        )}
      </div>

      
      <div className="w-full">
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          onBlur={handlePasswordBlur}  
          className={`${
            passwordError ? "bg-red-200" : "bg-gray-50"
          } border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5`}
          placeholder="**************"
        />
        {passwordError && (
          <p className="text-sm italic text-red-500">{passwordError}</p>
        )}
      </div>

      
      <Button
        disabled={
          email === "" ||
          password === "" ||
          Boolean(emailError) ||
          Boolean(passwordError)
        }
        className="w-full"
        onClick={handleLogin}
        color={"red"}
      >
        Login
      </Button>

      
      <div>
        <p>
          Do not have an account?
          <span className="px-2">
            <Link to="/register">Create Account</Link>
          </span>
        </p>
      </div>
    </div>
  );
}
