"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();


    // temporary check
    if (email && password) {

      // redirect after login
      router.push("/dashboard");

    } else {
      alert("Please enter email and password");
    }

  };


  return (
    <div className="min-h-screen flex items-center justify-center">

      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="border p-3 rounded"
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="border p-3 rounded"
        />


        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Login
        </button>


      </form>

    </div>
  );
}