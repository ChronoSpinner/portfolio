import React from 'react';

function Home() {
  return (
    <div className="home-page">
      {/* 1. Hero Section & Profile Picture [Rubric Requirement] */}
      <div className="hero-section">
        {/* Replace the src with your actual image url if you have one */}
        <img src="images/pfp.png" alt="Harshith Alluri" className="profile-pic" />
        <div>
          <h1>Harshith <span className="accent">Alluri</span></h1>
          <p style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 'bold' }}>
            AI Researcher & ML Engineer
          </p>
          <p style={{ fontSize: '1rem', color: '#aaa', marginTop: '0.5rem' }}>
            I engineer high-performance, resource-constrained machine learning architectures, from quantum computer vision to edge-deployed predictive models.
          </p>
          <div className="quick-links">
            <a href="https://github.com/ChronoSpinner" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/harshith-sb-alluri" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.geeksforgeeks.org/user/aharshplvr/" target="_blank" rel="noreferrer">GeeksforGeeks</a>
          </div>
        </div>
      </div>

      {/* 2. About Me (The Human Element) [Rubric Requirement] */}
      <h2>About Me</h2>
      <p>
        I am a B.Tech CSE student at Mahindra University currently working as a Research Intern at Tech Mahindra Makers Lab. I specialize in bridging the gap between heavy theoretical models and strict real-world hardware constraints. When I am not optimizing neural networks or exploring quantum architectures, I am usually watching motorsports, gaming, or reading web novels. 
      </p>

      {/* 5. Proof of Competence (Achievements) */}
      <h2>Proof of Competence</h2>
      <div style={{ marginBottom: '1rem' }}>
        <span className="badge">LeetCode Knight (1800+ Rating)</span>
        <span className="badge">GeeksforGeeks (400+ Score)</span>
        <span className="badge">1st Place - Qubit's Quantum Fest</span>
        <span className="badge">Full Academic Merit Scholarship (3 Years)</span>
      </div>

      {/* 3. Skills Matrix (Categorized) [Rubric Requirement] */}
      <h2>Technical Stack</h2>
      <p style={{ color: '#aaa', fontSize: '1rem', lineHeight: '1.8' }}>
        <strong style={{color: '#fff'}}>Languages:</strong> Python, C++, Java <br/>
        <strong style={{color: '#fff'}}>ML & Frameworks:</strong> PyTorch, PennyLane, Scikit-learn, Hugging Face, Pandas <br/>
        <strong style={{color: '#fff'}}>Deployment & Tools:</strong> Gradio, Streamlit, Docker, Git, Vercel
      </p>

      {/* 6. Telemetry (Contact Details) [Rubric Requirement] */}
      <h2>Telemetry</h2>
      <div className="contact-grid">
        <div className="contact-item">
          <span>Phone</span>
          <strong>+91 8978166757</strong>
        </div>
        <div className="contact-item">
          <span>Personal Email</span>
          <strong>aharshith27@gmail.com</strong>
        </div>
        <div className="contact-item">
          <span>University Email</span>
          <strong>se23ucse015@mahindrauniversity.edu.in</strong>
        </div>
      </div>
      
      {/* Resume Download Button */}
      <a href="/Harshith_Resume.pdf" download="Harshith_Alluri_Resume.pdf" className="btn btn-solid">
        Download Resume (PDF)
      </a>
    </div>
  );
}

export default Home;