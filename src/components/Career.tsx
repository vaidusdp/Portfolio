import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor&apos;s Degree in Computer Science</h4>
                <h5>Scaler School of Technology × BITS Pilani</h5>
              </div>
              <h3>AUG 2025 – PRESENT</h3>
            </div>
            <p>
              Bengaluru, Karnataka, India. Building a strong foundation in
              computer science, backend engineering, distributed systems, and
              full-stack application development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Teaching Assistant – Web Development</h4>
                <h5>Scaler School of Technology</h5>
              </div>
              <h3>AUG 2026 – PRESENT</h3>
            </div>
            <p>
              Support students with frontend and backend web development, debug
              React, Node.js and database-related issues, conduct doubt-solving
              sessions, and guide students through practical programming
              projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
