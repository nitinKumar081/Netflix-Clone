import React, { useState } from "react";
import "./Login.css";
import logo from "../../assests/netflix-logo.svg";
import { auth, login, signup } from '../../firebase';

const Login = () => {
  const [sign, setsign] = useState("Sign In");
  const [name, setname] = useState("");
  const [password, setpassword] = useState("");
  const [email, setemail] = useState("");

  const user_auth = async (event) => {
    event.preventDefault(); // ✅ correct spelling
    try {
      if (sign === "Sign In") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
    } catch (err) {
      console.error("Auth Error:", err);
      alert(err.message);
    }
  };

  return (
    <div className="login">
      <img src={logo} alt="Netflix Logo" className="netflix-logo" />

      <div className="login-form">
        <h1>{sign}</h1>

        {/* ✅ use onSubmit instead of button onClick */}
        <form onSubmit={user_auth}>
          {sign === "Sign Up" && (
            <input
              value={name}
              onChange={(e) => setname(e.target.value)}
              type="text"
              placeholder="Your Name"
              required
            />
          )}
          <input
            value={email}
            onChange={(e) => setemail(e.target.value)}
            type="email"
            placeholder="Enter Your Email"
            required
          />
          <input
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            type="password"
            placeholder="Enter Your Password"
            required
          />
          <button type="submit">{sign}</button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <p className="NeedHelp">Need help?</p>
          </div>
        </form>

        <div className="form-switch">
          {sign === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span className="signup" onClick={() => setsign("Sign Up")}>
                Sign Up Now
              </span>
            </p>
          ) : (
            <p>
              Already have an Account?{" "}
              <span className="signin" onClick={() => setsign("Sign In")}>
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
