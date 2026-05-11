import { useState } from "react";
import "../App.css";

function Login() {
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const sendOtp = () => {
    setOtpSent(true);

    // fake OTP
    alert("Your OTP is 1234");
  };

  const verifyOtp = () => {
    if (otp === "1234") {
      alert("Login Successful ✨");
    } else {
      alert("Wrong OTP");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login to GlowSkin</h2>

        {!otpSent ? (
          <>
            <input type="text" placeholder="Your Name" />

            <input type="text" placeholder="Mobile Number" />

            <button className="login-btn" onClick={sendOtp}>
              Send OTP
            </button>
          </>
        ) : (
          <>
            <p className="otp-text">
              Enter OTP sent to 1234567890
            </p>

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button className="login-btn" onClick={verifyOtp}>
              Verify & Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;




