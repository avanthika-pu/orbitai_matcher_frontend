// src/api/matchService.js

import { API_BASE_URL } from './config';

// ----------------------------------------------------------------------
// Endpoint 1: POST /match
// ----------------------------------------------------------------------
export const getRankedMatches = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/match`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching ranked matches:', error);
    throw error;
  }
};

// ----------------------------------------------------------------------
// Endpoint 2: GET /universities
// ----------------------------------------------------------------------
export const getAllUniversities = async (locationFilter = '') => {
  try {
    let url = `${API_BASE_URL}/universities`;
    if (locationFilter) {
      url += `?location=${encodeURIComponent(locationFilter)}`;
    }

    const response = await fetch(url);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching universities:', error);
    throw error;
  }
};


// ----------------------------------------------------------------------
// Endpoint 3: GET /universities/<id>
// ----------------------------------------------------------------------
export const getUniversityDetail = async (universityId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/universities/${universityId}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching detail for university ID ${universityId}:`, error);
    throw error;
  }
};