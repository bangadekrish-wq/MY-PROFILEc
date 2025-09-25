import React, { useState } from 'react';
import { FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';

const Profile = () => {
  const [isIndiaHovered, setIsIndiaHovered] = useState(false);
  const [isEnglishHovered, setIsEnglishHovered] = useState(false);

  return (
    <div style={{ color: 'white', textAlign: 'center', padding: '1rem' }}>
      <img
        src="prorfile.jpg"
        alt="Krish Bangade"
        style={{ borderRadius: '50%', width: '8rem', height: '8rem', margin: '0 auto 1rem' }}
      />
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>krish bangade</h1>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0.5rem 0' }}>
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            color: isIndiaHovered ? 'red' : '#9CA3AF', 
            cursor: 'pointer', 
            transition: 'color 0.3s, text-shadow 0.3s',
            textShadow: isIndiaHovered ? '0 0 8px red' : 'none'
          }}
          onMouseEnter={() => setIsIndiaHovered(true)}
          onMouseLeave={() => setIsIndiaHovered(false)}
        >
          <FaMapMarkerAlt style={{ marginRight: '0.5rem' }} />
          <span>India</span>
        </div>
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            color: isEnglishHovered ? 'blue' : '#9CA3AF', 
            marginLeft: '1rem',
            cursor: 'pointer',
            transition: 'color 0.3s, text-shadow 0.3s',
            textShadow: isEnglishHovered ? '0 0 8px blue' : 'none'
          }}
          onMouseEnter={() => setIsEnglishHovered(true)}
          onMouseLeave={() => setIsEnglishHovered(false)}
        >
          <FaGlobe style={{ marginRight: '0.5rem' }} />
          <span>English</span>
        </div>
      </div>
      <p style={{ color: '#6B7280' }}>Editor has not included a bio yet.</p>
    </div>
  );
};

export default Profile;
