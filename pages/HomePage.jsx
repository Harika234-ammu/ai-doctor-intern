import React from "react";
import { Link } from "react-router-dom"; // ✅ import Link
import "./Homepage.css";

export default function Homepage() {
  return (
    <div className="homepage">
      {/* LEFT SIDE */}
      <div className="left-side">
        <h1 className="welcome">WELCOME TO CAREPOINT</h1>

        {/* marquee text */}
        <div className="marquee">
          <p>
            Your health is our priority – we connect you with the right care. 💙
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right-side">
        {/* ✅ Link instead of <a> */}
        <Link to="/symptoms" className="find-btn">Find a Doctor</Link>
      </div>
    </div>
  );
}
