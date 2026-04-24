import React from 'react';

function Projects() {
  return (
    <div className="projects-page">
      <h1>Execution <span className="accent">Logs</span></h1>

      {/* Project 1 */}
      <div className="project-card">
        <h3>Quantum Vision Parameter Efficiency</h3>
        <p>
          <strong>The Constraint:</strong> Standard quantum simulators cannot handle the parameter bloat required for high-resolution 4K imagery. <br/>
          <strong>The Engineering:</strong> Tackled 4K image processing by dividing the image into patches and utilizing amplitude encoding. This brought the total parameter count under 1.5k, enabling efficient simulation without sacrificing localized image context.
        </p>
        <a href="https://github.com/ChronoSpinner/Quantum-efficient-High-res-image-processing" target="_blank" rel="noreferrer" className="btn">GitHub Repository</a>
      </div>

      {/* Project 2 */}
      <div className="project-card">
        <h3>Sugarcane Quality Analysis Platform</h3>
        <p>
          <strong>The Constraint:</strong> Handheld Near-Infrared (NIR) sensors require lightweight, highly reliable predictive models for edge environments. <br/>
          <strong>The Engineering:</strong> Bypassed heavy neural networks to build a predictive Partial Least Squares (PLS) regression model. Preprocessed the high-dimensional NIR data and actively deployed the system as a live interactive web application.
        </p>
        <a href="https://github.com/ChronoSpinner" target="_blank" rel="noreferrer" className="btn">GitHub Repository</a>
        <a href="https://codeblooded-xi.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-solid">View Live App</a>
      </div>

      {/* Project 3 */}
      <div className="project-card">
        <h3 style={{color: '#f0e936'}}>[Ongoing Research] Media Forensics</h3>
        <p>
          <strong>Status:</strong> Research Intern Project at Tech Mahindra Makers Lab. <br/>
          <strong>The Engineering:</strong> Engineering a novel deepfake detection model utilizing a Hybrid Variational Quantum Circuit (VQC) architecture. Specific methodology and codebase are currently under embargo pending publication.
        </p>
      </div>
    </div>
  );
}

export default Projects;