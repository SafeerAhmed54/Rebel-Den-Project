const API_BASE_URL = '/mockData.json';

export const fetchAllData = async () => {
  try {
    console.log(' Fetching data from', API_BASE_URL);
    
    const response = await fetch(API_BASE_URL);
    console.log(' Response status:', response.status, response.statusText);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(' Data fetched successfully:', data);
    
    return data;
  } catch (error) {
    console.error(' Error fetching data:', error);
    throw error;
  }
};

export const fetchUser = async () => {
  const data = await fetchAllData();
  console.log(' User data:', data.user);
  return data.user;
};


export const fetchProjects = async () => {
  const data = await fetchAllData();
  console.log(' Projects:', data.projects.length, 'items');
  return data.projects;
};


export const fetchLeaderboard = async () => {
  const data = await fetchAllData();
  console.log(' Leaderboard:', data.leaderboard.length, 'items');
  return data.leaderboard;
};

export const submitNotes = async (projectId, noteContent) => {
  try {
    console.log(' Submitting notes for project:', projectId);
    console.log(' Note content:', noteContent);
    
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simulate successful response
    console.log(' Notes submitted successfully');
    return {
      success: true,
      message: 'Notes submitted successfully!',
      data: {
        projectId,
        noteContent,
        timestamp: new Date().toISOString()
      }
    };
  } catch (error) {
    console.error(' Error submitting notes:', error);
    return {
      success: false,
      message: 'Failed to submit notes. Please try again.',
      error: error.message
    };
  }
};

/**
 * API service object with all methods
 */
const api = {
  fetchAllData,
  fetchUser,
  fetchProjects,
  fetchLeaderboard,
  submitNotes
};

export default api;
