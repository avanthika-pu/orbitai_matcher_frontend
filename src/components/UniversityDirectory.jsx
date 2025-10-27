// src/components/UniversityDirectory.jsx

import React, { useState, useEffect } from 'react';
import { getAllUniversities, getUniversityDetail } from '../api/matchService';

// --- Inner Component for Detail View (Unchanged) ---
const UniversityDetailButton = ({ universityId }) => {
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState(null);

  const fetchDetail = async () => {
    if (detail) {
      setDetail(null); 
      return;
    }
    setDetailLoading(true);
    setDetailError(null);
    try {
      const data = await getUniversityDetail(universityId);
      setDetail(data);
    } catch (err) {
      setDetailError('Failed to fetch detail.');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <button onClick={fetchDetail} disabled={detailLoading} style={{ 
          padding: '5px 10px', 
          fontSize: '12px', 
          backgroundColor: detail ? '#0056b3' : 'var(--color-primary)', 
      }}>
        {detailLoading ? 'Loading...' : detail ? 'Hide Details' : 'View Full Details'}
      </button>

      {detailError && <p style={{ color: 'var(--color-danger)', fontSize: '10px' }}>{detailError}</p>}
      
      {/* Detail Popover/Box */}
      {detail && (
        <div style={{ 
            marginTop: '10px',
            border: '1px solid var(--color-primary)', 
            padding: '10px', 
            fontSize: '12px', 
            background: '#fff',
            borderRadius: '4px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            minWidth: '200px'
        }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>Type: {detail.program_type}</p>
          <p style={{ margin: '3px 0' }}>Avg GMAT: {detail.avg_gmat}</p>
          <p style={{ margin: '3px 0' }}>Acceptance Rate: {detail.acceptance_rate}%</p>
          <p style={{ margin: 0 }}>Tuition: ${detail.tuition}</p>
        </div>
      )}
    </div>
  );
};

// --- Main Directory Component (Endpoint 2) ---
const UniversityDirectory = () => {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterLocation, setFilterLocation] = useState('');
  
  const [sortKey, setSortKey] = useState(null); 
  const [sortDirection, setSortDirection] = useState('asc');

  const fetchUniversities = async (location = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllUniversities(location); 
      setUniversities(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch university data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUniversities();
  }, []);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchUniversities(filterLocation);
  };
  
  const handleSort = (key) => {
    const direction = sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortKey(key);
    setSortDirection(direction);
    
    const sorted = [...universities].sort((a, b) => {
      let valA = a[key];
      let valB = b[key];
      
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      
      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setUniversities(sorted);
  };
  

  return (
    <div style={{ padding: '0 40px' }}> {/* Padding controls inner margin, outer container stretches */}
      <h1>University Directory</h1>
      
      {/* Filtering Section */}
      <form onSubmit={handleFilterSubmit} style={{ 
        marginBottom: '30px', 
        display: 'flex', 
        gap: '10px',
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
        maxWidth: '1200px'
      }}>
        <input
          type="text"
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
          placeholder="Filter by Location (e.g., Texas)"
          style={{ flexGrow: 1 }}
        />
        <button type="submit" style={{ backgroundColor: 'var(--color-success)' }}>Filter</button>
        <button 
          type="button" 
          onClick={() => { setFilterLocation(''); fetchUniversities(''); }} 
          style={{ backgroundColor: 'var(--color-danger)' }}
        >
          Clear Filter
        </button>
      </form>
      
      {loading && <p>Loading universities...</p>}
      {error && <p className="error-message">Error: {error}</p>}

      {/* University Table */}
      {!loading && !error && (
        <table style={{ 
          width: '100%', 
          maxWidth: '1200px',
          borderCollapse: 'collapse', 
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
        }}>
          <thead>
            <tr style={{ background: 'var(--color-primary)', color: 'white' }}>
              {/* Table Headers */}
              {['name', 'location', 'avg_gpa'].map(key => (
                <th key={key} onClick={() => handleSort(key)} style={{ 
                  cursor: 'pointer', 
                  padding: '15px', 
                  textAlign: 'left',
                  borderRight: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  {key.replace('_', ' ').toUpperCase()} {sortKey === key && (sortDirection === 'asc' ? '⬆️' : '⬇️')}
                </th>
              ))}
              <th style={{ padding: '15px', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {universities.map((uni, index) => (
              <tr key={uni.id} style={{ 
                borderBottom: '1px solid #eee',
                backgroundColor: index % 2 === 0 ? 'var(--color-background-soft)' : '#ffffff' 
              }}>
                <td style={{ padding: '12px 15px' }}>{uni.name}</td>
                <td style={{ padding: '12px 15px', color: 'var(--color-text-dark)' }}>{uni.location}</td>
                <td style={{ padding: '12px 15px', fontWeight: 'bold' }}>{uni.avg_gpa}</td>
                <td style={{ padding: '12px 15px' }}>
                  <UniversityDetailButton universityId={uni.id} /> 
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UniversityDirectory;