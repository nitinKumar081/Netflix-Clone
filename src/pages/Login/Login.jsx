import React, { useState } from "react";
import "./Login.css";
import logo from "../../assests/netflix-logo.svg"; // सही path

const Login = () => {
  const [sign, setsign] = useState("Sign In");

  return (
    <div className="login">
      <img src={logo} alt="Netflix Logo" className="netflix-logo" />
      
      <div className="login-form">
        <h1>{sign}</h1>
        
        <form>
          {sign === "Sign Up" && (
            <input type="text" placeholder="Your Name" />
          )}
          <input type="email" placeholder="Enter Your Email" />
          <input type="password" placeholder="Enter Your Password" />
          <button>{sign}</button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <p className="NeedHelp">Need help?</p>
          </div>
        </form>

        {/* 👇 Corrected formSwitch */}
        <div className="form-switch">
          {sign === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span
                className="signup"
                onClick={() => setsign("Sign Up")}
              >
                Sign Up Now
              </span>
            </p>
          ) : (
            <p>
              Already have an Account?{" "}
              <span
                className="signin"
                onClick={() => setsign("Sign In")}
              >
                Sign In Now
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
