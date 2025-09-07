import React, { useState, useEffect } from 'react';
import './JobsPage.css';
import JobCard from './JobCard';
import JobDetails from './JobDetails';

const JobsPage = ({ jobs, onAddJob, onDeleteJob, onEditJob, isAdmin, user }) => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('');
  const [filteredJobs, setFilteredJobs] = useState(jobs);
  const [currentPage, setCurrentPage] = useState(1);
  const JOBS_PER_PAGE = 18;
  const [showAddJobForm, setShowAddJobForm] = useState(false);
  const [showEditJobForm, setShowEditJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    imageUrl: '',
    applyLink: '',
    description: '',
    responsibilities: '',
    qualifications: '',
    howToApply: ''
  });

  // Get unique locations and job types for filters
  const locations = [...new Set(jobs.map(job => job.location))];
  const jobTypes = [...new Set(jobs.map(job => job.type))];

  useEffect(() => {
    let filtered = jobs;

    // Filter by search term (job title)
    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by location
    if (locationFilter) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    // Filter by job type
    if (jobTypeFilter) {
      filtered = filtered.filter(job => job.type === jobTypeFilter);
    }

    setFilteredJobs(filtered);
    setCurrentPage(1); // reset to first page when filters change
  }, [jobs, searchTerm, locationFilter, jobTypeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / JOBS_PER_PAGE));
  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const visibleJobs = filteredJobs.slice(startIndex, startIndex + JOBS_PER_PAGE);

  const scrollToTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (_) {
      window.scrollTo(0, 0);
    }
  };

  const goToPage = (page) => {
    const clamped = Math.min(Math.max(1, page), totalPages);
    if (clamped !== currentPage) {
      setCurrentPage(clamped);
      scrollToTop();
    }
  };

  const handleNextPage = () => goToPage(currentPage + 1);
  const handlePrevPage = () => goToPage(currentPage - 1);

  const handleJobClick = (job) => {
    setSelectedJob(job);
  };

  const handleBackToJobs = () => {
    setSelectedJob(null);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setJobTypeFilter('');
  };

  const handleAddJob = () => {
    if (!isAdmin) {
      alert('Only administrators can add jobs. Please sign in as an admin.');
      return;
    }
    setShowAddJobForm(true);
  };

  const handleCloseForm = () => {
    setShowAddJobForm(false);
    setNewJob({
      title: '',
      company: '',
      location: '',
      type: 'Full-time',
      imageUrl: '',
      applyLink: '',
      description: '',
      responsibilities: '',
      qualifications: '',
      howToApply: ''
    });
  };

  const handleEditJob = (job) => {
    if (!isAdmin) {
      alert('Only administrators can edit jobs. Please sign in as an admin.');
      return;
    }
    setEditingJob(job);
    setNewJob({
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      imageUrl: job.image || '',
      applyLink: job.applyLink || '',
      description: job.description,
      responsibilities: job.responsibilities ? job.responsibilities.join('\n') : '',
      qualifications: job.qualifications ? job.qualifications.join('\n') : '',
      howToApply: job.howToApply
    });
    setShowEditJobForm(true);
  };

  const handleCloseEditForm = () => {
    setShowEditJobForm(false);
    setEditingJob(null);
    setNewJob({
      title: '',
      company: '',
      location: '',
      type: 'Full-time',
      imageUrl: '',
      applyLink: '',
      description: '',
      responsibilities: '',
      qualifications: '',
      howToApply: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewJob(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitJob = async (e) => {
    e.preventDefault();
    
    if (!isAdmin) {
      alert('Only administrators can add jobs. Please sign in as an admin.');
      return;
    }

    const imageUrl = (newJob.imageUrl || '').trim() || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop';
    
    // Create new job object
    const jobToAdd = {
      title: newJob.title,
      company: newJob.company,
      location: newJob.location,
      type: newJob.type,
      postedDate: new Date().toISOString(), // Full timestamp with time
      image: imageUrl, // Use provided image or default
      applyLink: newJob.applyLink, // Add apply link
      description: newJob.description,
      responsibilities: newJob.responsibilities.split('\n').filter(item => item.trim() !== ''),
      qualifications: newJob.qualifications.split('\n').filter(item => item.trim() !== ''),
      howToApply: newJob.howToApply
    };

    // Call the parent function to add the job
    if (onAddJob) {
      onAddJob(jobToAdd);
    }

    // Close the form and reset
    handleCloseForm();
  };

  const handleSubmitEditJob = async (e) => {
    e.preventDefault();
    
    if (!isAdmin) {
      alert('Only administrators can edit jobs. Please sign in as an admin.');
      return;
    }

    // Keep existing image unless a new URL is provided; if none exist, use default
    let imageUrl = (newJob.imageUrl || '').trim() || editingJob.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop';
    
    // Create updated job object
    const updatedJob = {
      id: editingJob.id,
      title: newJob.title,
      company: newJob.company,
      location: newJob.location,
      type: newJob.type,
      postedDate: editingJob.postedDate || editingJob.createdAt,
      image: imageUrl,
      applyLink: newJob.applyLink,
      description: newJob.description,
      responsibilities: newJob.responsibilities.split('\n').filter(item => item.trim() !== ''),
      qualifications: newJob.qualifications.split('\n').filter(item => item.trim() !== ''),
      howToApply: newJob.howToApply
    };

    // Call the parent function to update the job
    if (onEditJob) {
      onEditJob(updatedJob);
    }

    // Close the form and reset
    handleCloseEditForm();
  };

  const handleDeleteJob = (jobId) => {
    if (!isAdmin) {
      alert('Only administrators can delete jobs. Please sign in as an admin.');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this job?')) {
      if (onDeleteJob) {
        onDeleteJob(jobId);
      }
    }
  };

  if (selectedJob) {
    return (
      <div className="jobs-page">
        <JobDetails job={selectedJob} onBack={handleBackToJobs} />
      </div>
    );
  }

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <h1>All Jobs</h1>
        <p>Find your next opportunity from our latest job postings</p>
        {isAdmin && (
          <button className="add-job-btn" onClick={handleAddJob}>
            + Add New Job
          </button>
        )}
        {user && !isAdmin && (
          <div className="admin-notice">
            <p>🔒 <strong>Limited Access:</strong> You can view jobs but need admin privileges to manage them.</p>
          </div>
        )}
      </div>

      <div className="search-filters">
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search job titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
          </div>
        </div>

        <div className="filters-section">
          <div className="filter-group">
            <label htmlFor="location-filter">Location:</label>
            <select
              id="location-filter"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="job-type-filter">Job Type:</label>
            <select
              id="job-type-filter"
              value={jobTypeFilter}
              onChange={(e) => setJobTypeFilter(e.target.value)}
            >
              <option value="">All Types</option>
              {jobTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      </div>

      <div className="jobs-results">
        <div className="results-header">
          <h2>Showing {filteredJobs.length} jobs</h2>
          {filteredJobs.length === 0 && (
            <p className="no-results">No jobs found matching your criteria. Try adjusting your filters.</p>
          )}
        </div>

        <div className="jobs-grid">
          {visibleJobs.map(job => (
            <div key={job.id} className="job-card-container">
              <JobCard job={job} onApply={handleJobClick} />
              {isAdmin && (
                <div className="job-actions">
                  <button 
                    className="edit-job-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditJob(job);
                    }}
                    title="Edit job"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button 
                    className="delete-job-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteJob(job.id);
                    }}
                    title="Delete job"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <div className="pagination">
            <button className="page-btn prev" onClick={handlePrevPage} disabled={currentPage === 1}>
              Previous
            </button>
            <div className="page-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .map((page) => (
                  <button
                    key={page}
                    className={`page-btn number ${page === currentPage ? 'active' : ''}`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </button>
                ))}
            </div>
            <button className="page-btn next" onClick={handleNextPage} disabled={currentPage === totalPages}>
              Next
            </button>
          </div>
        )}
      </div>

      {/* Add Job Form Popup */}
      {showAddJobForm && (
        <div className="popup-overlay">
          <div className="popup-form">
            <div className="popup-header">
              <h2>Add New Job</h2>
              <button className="close-btn" onClick={handleCloseForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmitJob}>
              <div className="form-group">
                <label htmlFor="title">Job Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={newJob.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">Company Name *</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={newJob.company}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">Location *</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={newJob.location}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="type">Job Type *</label>
                <select
                  id="type"
                  name="type"
                  value={newJob.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Attachment">Attachment</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="imageUrl">Job Image</label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  value={newJob.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
                <small className="form-help">Provide a direct image URL for the job posting. If left empty, a default image will be used.</small>
              </div>

              <div className="form-group">
                <label htmlFor="applyLink">Apply Link</label>
                <input
                  type="url"
                  id="applyLink"
                  name="applyLink"
                  value={newJob.applyLink}
                  onChange={handleInputChange}
                  placeholder="https://example.com/apply"
                />
                <small className="form-help">Leave empty if no direct apply link</small>
              </div>

              <div className="form-group">
                <label htmlFor="description">Job Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={newJob.description}
                  onChange={handleInputChange}
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="responsibilities">Key Responsibilities *</label>
                <textarea
                  id="responsibilities"
                  name="responsibilities"
                  value={newJob.responsibilities}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Enter each responsibility on a new line"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="qualifications">Qualifications & Experience *</label>
                <textarea
                  id="qualifications"
                  name="qualifications"
                  value={newJob.qualifications}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Enter each qualification on a new line"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="howToApply">How to Apply *</label>
                <textarea
                  id="howToApply"
                  name="howToApply"
                  value={newJob.howToApply}
                  onChange={handleInputChange}
                  rows="4"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseForm}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Add Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Job Form Popup */}
      {showEditJobForm && (
        <div className="popup-overlay">
          <div className="popup-form">
            <div className="popup-header">
              <h2>Edit Job</h2>
              <button className="close-btn" onClick={handleCloseEditForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmitEditJob}>
              <div className="form-group">
                <label htmlFor="edit-title">Job Title *</label>
                <input
                  type="text"
                  id="edit-title"
                  name="title"
                  value={newJob.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-company">Company Name *</label>
                <input
                  type="text"
                  id="edit-company"
                  name="company"
                  value={newJob.company}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-location">Location *</label>
                <input
                  type="text"
                  id="edit-location"
                  name="location"
                  value={newJob.location}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-type">Job Type *</label>
                <select
                  id="edit-type"
                  name="type"
                  value={newJob.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Attachment">Attachment</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="edit-imageUrl">Job Image</label>
                <input
                  type="url"
                  id="edit-imageUrl"
                  name="imageUrl"
                  value={newJob.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
                <small className="form-help">Provide a direct image URL for the job posting. If left empty, a default image will be used.</small>
              </div>

              <div className="form-group">
                <label htmlFor="edit-applyLink">Apply Link</label>
                <input
                  type="url"
                  id="edit-applyLink"
                  name="applyLink"
                  value={newJob.applyLink}
                  onChange={handleInputChange}
                  placeholder="https://example.com/apply"
                />
                <small className="form-help">Leave empty if no direct apply link</small>
              </div>

              <div className="form-group">
                <label htmlFor="edit-description">Job Description *</label>
                <textarea
                  id="edit-description"
                  name="description"
                  value={newJob.description}
                  onChange={handleInputChange}
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-responsibilities">Key Responsibilities *</label>
                <textarea
                  id="edit-responsibilities"
                  name="responsibilities"
                  value={newJob.responsibilities}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Enter each responsibility on a new line"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-qualifications">Qualifications & Experience *</label>
                <textarea
                  id="edit-qualifications"
                  name="qualifications"
                  value={newJob.qualifications}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Enter each qualification on a new line"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-howToApply">How to Apply *</label>
                <textarea
                  id="edit-howToApply"
                  name="howToApply"
                  value={newJob.howToApply}
                  onChange={handleInputChange}
                  rows="4"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseEditForm}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Update Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobsPage; 