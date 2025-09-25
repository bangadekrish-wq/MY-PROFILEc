import React from 'react';
import { SiAdobeaftereffects, SiAdobepremierepro } from 'react-icons/si';

const EditingTools = () => {
  return (
    <div style={{ color: 'white', padding: '1rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Editing Tools</h2>
      <div style={{ display: 'flex' }}>
        <button style={{ backgroundColor: '#1F2937', color: 'white', display: 'flex', alignItems: 'center', padding: '0.5rem 1rem', borderRadius: '0.5rem', marginRight: '1rem' }}>
          <SiAdobepremierepro style={{ marginRight: '0.5rem' }} />
          Adobe Premiere Pro
        </button>
        <button style={{ backgroundColor: '#1F2937', color: 'white', display: 'flex', alignItems: 'center', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>
          <SiAdobeaftereffects style={{ marginRight: '0.5rem' }} />
          DaVinci Resolve
        </button>
      </div>
    </div>
  );
};

export default EditingTools;
