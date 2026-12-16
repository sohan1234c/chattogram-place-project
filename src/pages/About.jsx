import React from "react";
export default function About() {
  return (
    <section className="about-card">
      <p className="eyebrow">A LITTLE ABOUT THE CREATOR</p>
      <h1>About this project</h1>
      <p className="about-intro">A simple React collection made as a first independent project.</p>
      <div className="about-details">
        <div><span className="info-label">NAME</span><strong>MD Imtiazul karim Sohan</strong></div>
        <div><span className="info-label">STUDENT ID</span><strong>C253001</strong></div>
        <div><span className="info-label">TOPIC</span><strong>Interesting places in Chattogram</strong></div>
      </div>
      <div className="reason-box">
        <span className="reason-mark">“</span>
        <p>I chose this topic because Chattogram has beautiful natural and historical places that I want to explore and share with others.</p>
      </div>
    </section>
  );
}
