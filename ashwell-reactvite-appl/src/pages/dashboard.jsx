import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import GradientText from "../reactBits/GradientText.jsx";
import DarkVeil from "../reactBits/DarkVeil.jsx";
import AddCustomerBox from "../boxs/addCustomerBox.jsx";
import { GitHub, LinkedIn, Instagram, Email } from "@mui/icons-material";
const SITE_KEY = "PASTE_SITE_KEY_HERE";

const Dashboard = () => {
  const [showBox, setShowBox] = useState(false);
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [captchaToken, setCaptchaToken] = useState(null);
const [loading, setLoading] = useState(false);
const handleLogin = async () => {
  console.log("LOGIN CLICKED");
  let isSuccess = false;

  if (!email || !password) {
    alert("Username and password required");
    return;
  }

  console.log("SENDING REQUEST", { email, password });

  try {
    setLoading(true);
   
    const res = await axios.post(
      "http://localhost:8080/users/login",
      { email, password },
      { headers: { "Content-Type": "application/json" } }
    );
      if (res.data?.token) {
      localStorage.setItem("token", res.data.token);
      setShowLogin(false);
      isSuccess = true;
    }

  } catch (err) {
    alert("Invalid Credentials");
  } finally {
    if(isSuccess){
      navigate("/");
    }
    setLoading(false);

  }
};





  return (
    <div className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden text-white">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <DarkVeil
          color="#00e5ff"
          backgroundColor="#0a0a0a"
          particleCount={80}
          particleSize={2}
          speed={0.5}
          style={{
            width: '100%',
            height: '100%'
          }}
        />
      </div>

      {/* Logo at top-left */}
      <div className="absolute top-6 left-8 z-20">
        <GradientText
          colors={["#00e5ff", "#00d9f5", "#00b8ff", "#00ffea"]}
          animationSpeed={3}
          showBorder={false}
          className="text-4xl md:text-5xl font-bold italic font-[Orbitron] tracking-widest drop-shadow-[0_0_20px_rgba(0,229,255,0.8)]"
        >
          Ashwell
        </GradientText>
      </div>

      {/* Main Section */}
      {!showBox && (
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-[Orbitron] bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,229,255,0.5)]">
            Ashwell Services
          </h1>
          
          {/* Subtitle */}
          <p className="text-cyan-200/90 text-xl md:text-2xl mb-2 font-light tracking-wide">
            Your Trusted IT Solutions Partner
          </p>
          
          {/* Description */}
          <p className="text-blue-200/80 text-lg mb-12 max-w-2xl leading-relaxed font-light">
            Professional laptop repairs, printer services, hardware solutions, and comprehensive IT support
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-6 justify-center">
            <button
              onClick={() => setShowBox(true)}
              className="px-10 py-4 text-xl cursor-pointer font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105 border border-cyan-400/30 hover:border-cyan-300/50"
            >
            Sign Up Now
            </button>

            <button onClick={() => setShowLogin(true)}  className="px-10 py-4 text-xl cursor-pointer font-semibold bg-transparent border-2 border-cyan-400/50 text-cyan-300 rounded-xl shadow-2xl hover:shadow-cyan-400/30 transition-all duration-300 hover:scale-105 hover:bg-cyan-400/10">
             Login 
            </button>
          </div>

          {/* Services Highlights */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
            <div className="bg-black/20 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-400/40 transition-all duration-300">
              <div className="text-cyan-400 text-3xl mb-3">💻</div>
              <h3 className="text-cyan-300 text-lg font-semibold mb-2">Laptop Repairs</h3>
              <p className="text-blue-200/70 text-sm">Screen replacement, hardware upgrades, software issues, and more</p>
            </div>
            
            <div className="bg-black/20 backdrop-blur-sm border border-blue-500/20 rounded-lg p-6 hover:border-blue-400/40 transition-all duration-300">
              <div className="text-blue-400 text-3xl mb-3">🖨️</div>
              <h3 className="text-blue-300 text-lg font-semibold mb-2">Printer Services</h3>
              <p className="text-blue-200/70 text-sm">Installation, maintenance, cartridge replacement, and troubleshooting</p>
            </div>
            
            <div className="bg-black/20 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-400/40 transition-all duration-300">
              <div className="text-cyan-400 text-3xl mb-3">🔧</div>
              <h3 className="text-cyan-300 text-lg font-semibold mb-2">IT Support</h3>
              <p className="text-blue-200/70 text-sm">Network setup, virus removal, data recovery, and technical assistance</p>
            </div>
          </div>
        </div>
      )}
      {showLogin && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/80">
          <div className="bg-black/90 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-10 w-full max-w-md shadow-2xl">

            <h2 className="text-3xl font-bold text-center mb-8 text-cyan-400">
              Sign In
            </h2>

            <input
              type="text"
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-4 px-4 py-3 rounded bg-black border border-cyan-400/30 text-white"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-6 px-4 py-3 rounded bg-black border border-cyan-400/30 text-white"
            />

            <div className="flex justify-center mb-6">
              <ReCAPTCHA
                sitekey={SITE_KEY}
                theme="dark"
                onChange={(token) => setCaptchaToken(token)}
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <button
              onClick={() => setShowLogin(false)}
              className="mt-6 text-sm text-cyan-300 hover:underline w-full text-center"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      )}

      {/* AddCustomerBox */}
      {showBox && <AddCustomerBox setShowBox={setShowBox} />}

      {/* Footer Social Icons */}
      <div className="absolute bottom-6 flex gap-6 z-10">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-black/30 backdrop-blur-sm border border-cyan-500/20 rounded-full hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 hover:scale-110 group"
        >
          <GitHub className="text-cyan-300 group-hover:text-cyan-200" fontSize="medium" />
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-black/30 backdrop-blur-sm border border-blue-500/20 rounded-full hover:border-blue-400 hover:bg-blue-500/10 transition-all duration-300 hover:scale-110 group"
        >
          <LinkedIn className="text-blue-300 group-hover:text-blue-200" fontSize="medium" />
        </a>
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-black/30 backdrop-blur-sm border border-pink-500/20 rounded-full hover:border-pink-400 hover:bg-pink-500/10 transition-all duration-300 hover:scale-110 group"
        >
          <Instagram className="text-pink-300 group-hover:text-pink-200" fontSize="medium" />
        </a>
        <a
          href="mailto:contact@ashwellservices.com"
          className="p-3 bg-black/30 backdrop-blur-sm border border-green-500/20 rounded-full hover:border-green-400 hover:bg-green-500/10 transition-all duration-300 hover:scale-110 group"
        >
          <Email className="text-green-300 group-hover:text-green-200" fontSize="medium" />
        </a>
      </div>
    </div>
  );
};

export default Dashboard;