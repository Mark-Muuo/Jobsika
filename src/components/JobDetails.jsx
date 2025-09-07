import React from 'react';
import './JobDetails.css';

const JobDetails = ({ job, onBack }) => {
  // Function to convert email addresses to clickable links
  const formatTextWithLinks = (text) => {
    if (!text) return '';
    
    // Email regex pattern
    const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
    
    return text.split(emailRegex).map((part, index) => {
      if (emailRegex.test(part)) {
        return (
          <a 
            key={index} 
            href={`mailto:${part}`}
            className="email-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };
  return (
    <div className="job-details">
      <div className="job-details-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Jobs
        </button>
      </div>
      
      <div className="job-details-content">
        <div className="job-details-hero">
          <div className="job-details-image">
            <img src={job.image} alt={job.title} />
          </div>
          <div className="job-details-info">
            <h1 className="job-details-title">{job.title}</h1>
            <p className="job-details-company">{job.company}</p>
            <p className="job-details-location">{job.location}</p>
            <div className="job-details-meta">
              <span className="job-type">{job.type}</span>
            </div>
          </div>
        </div>

        <div className="job-details-body">
          <div className="job-section">
            <h2>Job Description</h2>
            <p>{job.description}</p>
          </div>

          <div className="job-section">
            <h2>Key Responsibilities</h2>
            <ul>
              {job.responsibilities.map((responsibility, index) => (
                <li key={index}>{responsibility}</li>
              ))}
            </ul>
          </div>

          <div className="job-section">
            <h2>Qualifications & Experience</h2>
            <ul>
              {job.qualifications.map((qualification, index) => (
                <li key={index}>{qualification}</li>
              ))}
            </ul>
          </div>

          <div className="job-section">
            <h2>How to Apply</h2>
            <div className="apply-instructions">
              <p>{formatTextWithLinks(job.howToApply)}</p>
              {job.applyLink && (
                <div className="apply-actions">
                  <button 
                    className="apply-button primary"
                    onClick={() => window.open(job.applyLink, '_blank')}
                  >
                    Apply Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails; 