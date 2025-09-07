import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc,
  doc, 
  deleteDoc, 
  updateDoc,
  query,
  orderBy,
  serverTimestamp,
  setDoc 
} from 'firebase/firestore';
import { db } from '../firebase';

// Collection names
const JOBS_COLLECTION = 'jobs';
const USERS_COLLECTION = 'users';

// Add a new job to Firestore
export const addJob = async (jobData) => {
  try {
    const docRef = await addDoc(collection(db, JOBS_COLLECTION), {
      ...jobData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    // Return job with Firebase document ID as the job ID
    return { 
      id: docRef.id, // Use Firebase document ID
      ...jobData 
    };
  } catch (error) {
    console.error('Error adding job: ', error);
    throw error;
  }
};

// Get all jobs from Firestore
export const getJobs = async () => {
  try {
    const q = query(collection(db, JOBS_COLLECTION), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const jobs = [];
    querySnapshot.forEach((doc) => {
      const jobData = doc.data();
      // Use Firebase document ID as the job ID, not the numeric ID from job data
      const job = { 
        id: doc.id, // Use Firebase document ID
        ...jobData 
      };
      jobs.push(job);
      console.log('GetJobs - Document ID:', doc.id, 'Job data ID:', jobData.id, 'Final job ID:', job.id, 'Title:', job.title);
    });
    console.log('GetJobs - Total jobs loaded:', jobs.length);
    return jobs;
  } catch (error) {
    console.error('Error getting jobs: ', error);
    throw error;
  }
};

// Delete a job from Firestore
export const deleteJob = async (jobId) => {
  try {
    console.log('DeleteJob - jobId:', jobId, 'Type:', typeof jobId);
    
    await deleteDoc(doc(db, JOBS_COLLECTION, jobId));
    console.log('DeleteJob - Document deleted successfully');
    return jobId;
  } catch (error) {
    console.error('Error deleting job: ', error);
    console.error('DeleteJob - Error details:', {
      message: error.message,
      code: error.code,
      jobId: jobId
    });
    throw error;
  }
};

// Update a job in Firestore
export const updateJob = async (jobId, jobData) => {
  try {
    console.log('UpdateJob - jobId:', jobId, 'Type:', typeof jobId);
    
    const jobRef = doc(db, JOBS_COLLECTION, jobId);
    await updateDoc(jobRef, {
      ...jobData,
      updatedAt: serverTimestamp()
    });
    // Return job with Firebase document ID as the job ID
    return { 
      id: jobId, // Use Firebase document ID
      ...jobData 
    };
  } catch (error) {
    console.error('Error updating job: ', error);
    throw error;
  }
};

// Get a single job by ID
export const getJobById = async (jobId) => {
  try {
    console.log('GetJobById - jobId:', jobId, 'Type:', typeof jobId);
    const jobRef = doc(db, JOBS_COLLECTION, jobId);
    const jobSnap = await getDoc(jobRef);
    if (jobSnap.exists()) {
      return { id: jobSnap.id, ...jobSnap.data() };
    } else {
      throw new Error('Job not found');
    }
  } catch (error) {
    console.error('Error getting job: ', error);
    throw error;
  }
};

// User role management functions
export const createUserProfile = async (userId, userData) => {
  try {
    await setDoc(doc(db, USERS_COLLECTION, userId), {
      ...userData,
      role: 'user', // Default role
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { id: userId, ...userData, role: 'user' };
  } catch (error) {
    console.error('Error creating user profile: ', error);
    throw error;
  }
};

export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, USERS_COLLECTION, userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return { id: userSnap.id, ...userSnap.data() };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting user profile: ', error);
    throw error;
  }
};

export const updateUserRole = async (userId, role) => {
  try {
    const userRef = doc(db, USERS_COLLECTION, userId);
    await updateDoc(userRef, {
      role: role,
      updatedAt: serverTimestamp()
    });
    return { id: userId, role: role };
  } catch (error) {
    console.error('Error updating user role: ', error);
    throw error;
  }
}; 