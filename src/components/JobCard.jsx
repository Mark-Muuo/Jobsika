import React from 'react';
import './JobCard.css';

const JobCard = ({ job, onApply }) => {
  const handleCardClick = () => {
    if (onApply) {
      onApply(job);
    }
  };

  const getTimeSincePosted = (postedDate) => {
    let date;
    
    // Handle Firebase timestamp
    if (postedDate && typeof postedDate === 'object' && postedDate.toDate) {
      date = postedDate.toDate();
    } else if (postedDate) {
      // Handle ISO string or date string
      date = new Date(postedDate);
    } else {
      return 'Recently posted';
    }

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Recently posted';
    }

    const now = new Date();
    const diffInMs = now - date;
    
    // If negative, it means the date is in the future (timezone issues)
    if (diffInMs < 0) {
      return 'Just now';
    }
    
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));

    if (diffInDays > 0) {
      if (diffInDays === 1) return '1 day ago';
      if (diffInDays < 7) return `${diffInDays} days ago`;
      if (diffInDays < 30) {
        const weeks = Math.floor(diffInDays / 7);
        return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
      }
      if (diffInDays < 365) {
        const months = Math.floor(diffInDays / 30);
        return months === 1 ? '1 month ago' : `${months} months ago`;
      }
      const years = Math.floor(diffInDays / 365);
      return years === 1 ? '1 year ago' : `${years} years ago`;
    } else if (diffInHours > 0) {
      return diffInHours === 1 ? '1 hour ago' : `${diffInHours} hours ago`;
    } else if (diffInMinutes > 0) {
      return diffInMinutes === 1 ? '1 minute ago' : `${diffInMinutes} minutes ago`;
    } else {
      return 'Just now';
    }
  };

  return (
    <div className="job-card" onClick={handleCardClick}>
      <div className="job-card-image">
        <img src={job.image} alt={job.title} />
      </div>
      <div className="job-card-content">
        <h3 className="job-title">{job.title}</h3>
        <p className="job-company">{job.company}</p>
        <p className="job-location">{job.location}</p>
        <p className="job-posted-time">{getTimeSincePosted(job.postedDate || job.createdAt)}</p>
      </div>
    </div>
  );
};

export default JobCard; 