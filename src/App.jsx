import './App.css'
import { useState, useEffect } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import JobCard from './components/JobCard'
import JobDetails from './components/JobDetails'
import JobsPage from './components/JobsPage'
import About from './components/About'
import Auth from './components/Auth'
import AdminPanel from './components/AdminPanel'
import { getJobs, addJob as addJobToFirebase, deleteJob as deleteJobFromFirebase, updateJob as updateJobInFirebase, createUserProfile, getUserProfile } from './services/firebaseService'

// Basic path mapping without react-router
const pageFromPath = (pathname) => {
  if (!pathname) return 'home';
  if (pathname.startsWith('/admin')) return 'admin';
  if (pathname.startsWith('/jobs')) return 'jobs';
  if (pathname.startsWith('/about')) return 'about';
  return 'home';
};

const pathFromPage = (page) => {
  switch (page) {
    case 'admin':
      return '/admin';
    case 'jobs':
      return '/jobs';
    case 'about':
      return '/about';
    case 'home':
    default:
      return '/';
  }
};

function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [currentPage, setCurrentPage] = useState(() => pageFromPath(window.location.pathname));
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Listen for authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Get or create user profile
        try {
          let profile = await getUserProfile(user.uid);
          if (!profile) {
            // Create new user profile
            profile = await createUserProfile(user.uid, {
              email: user.email,
              displayName: user.displayName || user.email.split('@')[0],
              photoURL: user.photoURL
            });
          }
          setUserProfile(profile);
        } catch (error) {
          console.error('Error handling user profile:', error);
        }
      } else {
        setUserProfile(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sync UI with browser navigation (back/forward or manual typing)
  useEffect(() => {
    const onPopState = () => setCurrentPage(pageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Load jobs from Firebase on component mount (public access)
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      console.log('Loading jobs from Firebase...');
      console.log('Firebase config check:', {
        apiKey: !!import.meta.env.VITE_FIREBASE_API_KEY,
        projectId: !!import.meta.env.VITE_FIREBASE_PROJECT_ID,
        authDomain: !!import.meta.env.VITE_FIREBASE_AUTH_DOMAIN
      });
      const jobsData = await getJobs();
      console.log('Jobs loaded from Firebase:', jobsData);
      console.log('Jobs details:', jobsData.map(j => ({ id: j.id, title: j.title, createdAt: j.createdAt })));
      setJobs(jobsData);
    } catch (error) {
      console.error('Error loading jobs:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      // Don't reset jobs on error, just log the error
      // This prevents losing data when Firebase is temporarily unavailable
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
      setCurrentPage('home');
      setSelectedJob(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  // Check if user is admin
  const isAdmin = userProfile?.role === 'admin';

  // Sort jobs by posted date (newest first)
  const sortedJobs = [...jobs].sort((a, b) => {
    const dateA = a.postedDate || a.createdAt?.toDate?.() || new Date(a.postedDate);
    const dateB = b.postedDate || b.createdAt?.toDate?.() || new Date(b.postedDate);
    return new Date(dateB) - new Date(dateA);
  });

  const handleJobClick = (job) => {
    setSelectedJob(job);
  };

  const handleBackToJobs = () => {
    setSelectedJob(null);
  };

  const handleNavigation = (page) => {
    const targetPath = pathFromPage(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setCurrentPage(page);
    setSelectedJob(null);
  };

  const handleAddJob = async (newJob) => {
    if (!isAdmin) {
      console.error('Only admins can add jobs');
      return;
    }
    
    try {
      console.log('Adding job to Firebase:', newJob);
      console.log('User profile:', userProfile);
      console.log('Is admin:', isAdmin);
      // Add to Firebase
      const addedJob = await addJobToFirebase(newJob);
      console.log('Job added successfully:', addedJob);
      // Update local state
      setJobs(prevJobs => [addedJob, ...prevJobs]);
    } catch (error) {
      console.error('Error adding job:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      // Fallback to local state if Firebase fails
      setJobs(prevJobs => [newJob, ...prevJobs]);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!isAdmin) {
      console.error('Only admins can delete jobs');
      return;
    }
    
    try {
      console.log('Deleting job from Firebase:', jobId);
      console.log('Job ID type:', typeof jobId);
      console.log('Current jobs before deletion:', jobs.map(j => ({ id: j.id, title: j.title })));
      
      // Find the job in our local state to get the Firebase document ID
      const jobToDelete = jobs.find(job => job.id === jobId);
      if (!jobToDelete) {
        console.error('Job not found in local state:', jobId);
        return;
      }
      
      // Get the Firebase document ID from the job object
      // The job object has the Firebase document ID as its 'id' property
      const firebaseDocId = jobToDelete.id;
      console.log('Job to delete:', jobToDelete);
      console.log('Firebase document ID to delete:', firebaseDocId);
      
      // Delete from Firebase using the Firebase document ID
      await deleteJobFromFirebase(firebaseDocId);
      console.log('Job deleted successfully from Firebase');
      
      // Update local state
      setJobs(prevJobs => {
        const filteredJobs = prevJobs.filter(job => job.id !== jobId);
        console.log('Jobs after local deletion:', filteredJobs.map(j => ({ id: j.id, title: j.title })));
        return filteredJobs;
      });
    } catch (error) {
      console.error('Error deleting job:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      // Fallback to local state if Firebase fails
      setJobs(prevJobs => prevJobs.filter(job => job.id !== jobId));
    }
  };

  const handleEditJob = async (updatedJob) => {
    if (!isAdmin) {
      console.error('Only admins can edit jobs');
      return;
    }
    
    try {
      console.log('Updating job in Firebase:', updatedJob);
      console.log('Job ID type:', typeof updatedJob.id);
      
      // Find the original job to get the Firebase document ID
      const originalJob = jobs.find(job => job.id === updatedJob.id);
      if (!originalJob) {
        console.error('Original job not found in local state:', updatedJob.id);
        return;
      }
      
      // Get the Firebase document ID from the original job object
      const firebaseDocId = originalJob.id;
      console.log('Original job:', originalJob);
      console.log('Firebase document ID to update:', firebaseDocId);
      
      // Update in Firebase using the Firebase document ID
      await updateJobInFirebase(firebaseDocId, updatedJob);
      console.log('Job updated successfully');
      // Update local state
      setJobs(prevJobs => prevJobs.map(job => 
        job.id === updatedJob.id ? updatedJob : job
      ));
    } catch (error) {
      console.error('Error updating job:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      // Fallback to local state if Firebase fails
      setJobs(prevJobs => prevJobs.map(job => 
        job.id === updatedJob.id ? updatedJob : job
      ));
    }
  };

  // Show loading screen while checking authentication
  if (authLoading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Show authentication page if user is not signed in and trying to access admin features
  if (!user && (currentPage === 'admin' || currentPage === 'auth')) {
    return <Auth />;
  }

  if (loading) {
    return (
      <div className="app">
        <Navbar onNavigate={handleNavigation} currentPage={currentPage} user={user} userProfile={userProfile} onSignOut={handleSignOut} />
        <main className="main-content">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading jobs...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (selectedJob) {
    return (
      <div className="app">
        <Navbar onNavigate={handleNavigation} currentPage={currentPage} user={user} userProfile={userProfile} onSignOut={handleSignOut} />
        <main className="main-content">
          <JobDetails job={selectedJob} onBack={handleBackToJobs} />
        </main>
        <Footer />
      </div>
    );
  }

  if (currentPage === 'admin') {
    return (
      <div className="app">
        <Navbar onNavigate={handleNavigation} currentPage={currentPage} user={user} userProfile={userProfile} onSignOut={handleSignOut} />
        <main className="main-content">
          <AdminPanel userProfile={userProfile} />
        </main>
        <Footer />
      </div>
    );
  }

  if (currentPage === 'jobs') {
    return (
      <div className="app">
        <Navbar onNavigate={handleNavigation} currentPage={currentPage} user={user} userProfile={userProfile} onSignOut={handleSignOut} />
        <main className="main-content">
          <JobsPage 
            jobs={sortedJobs} 
            onAddJob={handleAddJob} 
            onDeleteJob={handleDeleteJob} 
            onEditJob={handleEditJob}
            isAdmin={isAdmin}
            user={user}
          />
        </main>
        <Footer />
      </div>
    );
  }

  if (currentPage === 'about') {
    return (
      <div className="app">
        <Navbar onNavigate={handleNavigation} currentPage={currentPage} user={user} userProfile={userProfile} onSignOut={handleSignOut} />
        <main className="main-content">
          <About />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar onNavigate={handleNavigation} currentPage={currentPage} user={user} userProfile={userProfile} onSignOut={handleSignOut} />
      <main className="main-content">
        <div className="hero-section">
          <h1>Find Your Dream Job</h1>
          <p>Discover thousands of job opportunities with all the information you need. Its your future.</p>
        </div>
        
        <div className="jobs-section">
          <h2>Featured Jobs</h2>
          <div className="jobs-grid">
            {sortedJobs.slice(0, 6).map(job => (
              <JobCard key={job.id} job={job} onApply={handleJobClick} />
            ))}
          </div>
          <div className="view-all-jobs">
            <button 
              className="view-all-btn"
              onClick={() => handleNavigation('jobs')}
            >
              View All Jobs
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
