import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h1>VAIDUS</h1>
            <h2>BENGALURU, INDIA</h2>
            <p className="landing-sub">
              Full-stack developer exploring backend engineering, distributed
              systems and modern web technologies.
            </p>
          </div>
          <div className="landing-info">
            <h3>Full-Stack Developer</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">BUILDING SYSTEMS.</div>
              <div className="landing-h2-2">ENGINEERING EXPERIENCES.</div>
            </h2>
            <h2>
              <div className="landing-h2-info">ENGINEERING EXPERIENCES.</div>
              <div className="landing-h2-info-1">BUILDING SYSTEMS.</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
