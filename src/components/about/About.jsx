import React from "react";
import "./About.css";
import Image from "../../assets/avatar-2.svg";
import Resume from "../../assets/Devansh_Pandey_CV.pdf";
import AboutBox from "./AboutBox";

const About = () => {
  const downloadResume = () => {
    window.open(Resume, "_blank");
  };

  return (
    <section className="about container section" id="about">
      <h2 className="section__title">About Me</h2>

      <div className="about__container grid">
        <img src={Image} alt="" className="about__img" />

        <div className="about__data grid">
          <div className="about__info">
            <p className="about__description">
              Hello! I'm Devansh, based in Indore, India. I recently completed
              my B.Tech in Computer Science at SGSITS Indore, and I'm now
              working as a Software Engineer at Infosys.
              <br />
              <br />
              I'm passionate about building scalable backend systems and applied
              AI products. Over the past year I've designed containerized
              microservices, integrated dozens of APIs, built LLM-powered
              features for production apps, and taught AI/ML to learners as a
              curriculum developer. I've also built multi-agent LLM systems and
              real-time computer vision projects, and my research on cricket
              shot classification was accepted for publication in IEEE Xplore.
              <br />
              <br />
              Here are a few technologies I've been working with recently:
            </p>

            <h4 className="about__tech-category">Languages &amp; Databases</h4>
            <ul className="about__list">
              <li>Python</li>
              <li>Java</li>
              <li>JavaScript</li>
              <li>TypeScript</li>
              <li>SQL</li>
              <li>PostgreSQL</li>
              <li>Redis</li>
            </ul>

            <h4 className="about__tech-category">Web &amp; Backend</h4>
            <ul className="about__list">
              <li>React.js</li>
              <li>Next.js</li>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>Flask</li>
              <li>FastAPI</li>
              <li>REST APIs</li>
              <li>Tailwind CSS</li>
              <li>ShadCN UI</li>
            </ul>

            <h4 className="about__tech-category">
              Systems &amp; Infrastructure
            </h4>
            <ul className="about__list">
              <li>Docker</li>
              <li>Kubernetes</li>
              <li>Microservices</li>
              <li>Distributed Systems</li>
              <li>AWS</li>
              <li>CI/CD</li>
              <li>Model Serving</li>
              <li>System Design</li>
            </ul>

            <h4 className="about__tech-category">AI / ML</h4>
            <ul className="about__list">
              <li>PyTorch</li>
              <li>TensorFlow</li>
              <li>Scikit-learn</li>
              <li>OpenCV</li>
              <li>MediaPipe</li>
              <li>Transformers</li>
              <li>NLP</li>
            </ul>

            <h4 className="about__tech-category">LLMs &amp; Agents</h4>
            <ul className="about__list">
              <li>LangChain</li>
              <li>LangGraph</li>
              <li>RAG</li>
              <li>FAISS</li>
              <li>Multi-Agent Systems</li>
              <li>Tool Calling</li>
              <li>Prompt Engineering (OpenAI API)</li>
            </ul>

            <button className="btn" onClick={downloadResume}>
              Download CV
            </button>
          </div>
        </div>
      </div>

      <AboutBox />
    </section>
  );
};

export default About;
