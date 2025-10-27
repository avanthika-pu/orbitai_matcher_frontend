// src/components/RightFitMatcher.jsx

import React, { useState } from 'react';
import { getRankedMatches } from '../api/matchService';

// Function to determine color based on chance percentage (Unchanged)
const getChanceColor = (chance) => {
    const p = parseFloat(chance);
    if (p >= 70) return 'var(--color-success)'; 
    if (p >= 40) return 'var(--color-warning)'; 
    return 'var(--color-danger)'; 
};


const RightFitMatcher = () => {
  const [formData, setFormData] = useState({
    gmat_score: 710, 
    gpa: 3.6, 
    target_program_type: 'MBA',
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResults(null);
    setLoading(true);

    const gmat = parseInt(formData.gmat_score);
    const gpa = parseFloat(formData.gpa);

    if (
      isNaN(gmat) || gmat < 0 || gmat > 800 ||
      isNaN(gpa) || gpa < 0.0 || gpa > 4.0
    ) {
      setError('Please ensure GMAT is 0-800 and GPA is 0.0-4.0.');
      setLoading(false);
      return;
    }

    const payload = {
      ...formData,
      gmat_score: gmat,
      gpa: gpa,
    };

    try {
      const matchResults = await getRankedMatches(payload);
      setResults(matchResults);
    } catch (err) {
      setError(err.message || 'Failed to get college matches. Please check the backend connection and API URL.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '0 40px' }}> {/* Padding controls inner margin, outer container stretches */}
      <h1>Right Fit Matcher</h1>
      <p style={{ color: 'var(--color-text-dark)' }}>Enter your profile details to see universities ranked by admission probability.</p>
      
      {/* Form Input Section - Grid Layout */}
      <form onSubmit={handleSubmit} style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          maxWidth: '1000px', /* This keeps the form compact and readable */
          margin: '0', 
          gap: '15px', 
          padding: '25px', 
          backgroundColor: '#ffffff',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
        }}>
        <input
          type="number"
          name="gmat_score"
          value={formData.gmat_score}
          onChange={handleChange}
          placeholder="GMAT (0-800)"
          min="0"
          max="800"
          required
        />
        <input
          type="number"
          name="gpa"
          value={formData.gpa}
          onChange={handleChange}
          placeholder="GPA (0.0-4.0)"
          step="0.1"
          min="0.0"
          max="4.0"
          required
        />
        <select
          name="target_program_type"
          value={formData.target_program_type}
          onChange={handleChange}
          required
        >
          <option value="MBA">MBA</option>
          <option value="MS">MS</option>
        </select>
        <button type="submit" disabled={loading} style={{ 
          backgroundColor: 'var(--color-primary)', 
          gridColumn: 'span 1' 
        }}>
          {loading ? 'Matching...' : 'Find My Match'}
        </button>
      </form>

      {error && <p className="error-message">🚨 Error: {error}</p>}

      {/* Results/Output Display */}
      {results && (
        <div style={{ marginTop: '40px', maxWidth: '1000px' }}>
          <h3>Top College Matches ({results.length} Results)</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {results.map((item, index) => (
              <li key={item.university} style={{ 
                borderLeft: `5px solid ${getChanceColor(item.admission_chance)}`, 
                padding: '15px', 
                marginBottom: '10px', 
                borderRadius: '6px', 
                backgroundColor: '#ffffff',
                boxShadow: '0 1px 5px rgba(0, 0, 0, 0.05)',
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center' 
              }}>
                <div>
                  <strong style={{ fontSize: '1.1em' }}>{index + 1}. {item.university}</strong>
                  <p style={{ margin: '5px 0 0', fontSize: '13px', color: 'var(--color-text-dark)' }}>
                    Avg Stats: GMAT {item.program_stats.avg_gmat}, GPA {item.program_stats.avg_gpa}
                  </p>
                </div>
                <div style={{ 
                  fontSize: '1.4em', 
                  fontWeight: 'bold', 
                  color: getChanceColor(item.admission_chance) 
                }}>
                  {item.admission_chance}% Chance
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {results && results.length === 0 && !loading && (
        <p style={{ marginTop: '15px', color: 'var(--color-text-dark)' }}>No matches found for your criteria.</p>
      )}
    </div>
  );
};

export default RightFitMatcher;