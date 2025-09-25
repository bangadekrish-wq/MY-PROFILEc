import React from 'react';
import { FaEnvelope, FaInstagram } from 'react-icons/fa';

const SocialLinks = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#9CA3AF', margin: '1rem 0' }}>
      <a href="https://www.krishbangade@gmail.com" style={{ marginRight: '1rem' }}>
        <FaEnvelope size={24} />
      </a>
      <a href="https://www.instagram.com/___krish__2708?igsh=d2trYjNyeTRqcXR4">
        <FaInstagram size={24} />
      </a>
    </div>
  );
};

export default SocialLinks;
