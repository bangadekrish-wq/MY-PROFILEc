import React, { useEffect } from 'react';
import Profile from './components/Profile';
import EditingTools from './components/EditingTools';
import SocialLinks from './components/SocialLinks';
import AspectSection from './components/AspectSection';
import './App.css';

function App() {
  useEffect(() => {
    const videos = Array.from(document.querySelectorAll('video'));
    const handlePlay = (event) => {
      videos.forEach((vid) => {
        if (vid !== event.target) {
          vid.pause();
        }
      });
    };
    videos.forEach((vid) => vid.addEventListener('play', handlePlay));
    return () => videos.forEach((vid) => vid.removeEventListener('play', handlePlay));
  }, []);
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'black' }}>
      <div style={{ margin: '0 auto', padding: '1rem', maxWidth: '80rem' }}>
        <div className="layout">
          <div className="left-col">
            <Profile />
            <SocialLinks />
          </div>
          <div className="right-col">
            <EditingTools />
            <AspectSection title="My Work" aspect="16:9" wrap={false} className="work-wide">
              <div className="box aspect-16x9">
                <div className="box-inner">
                  <video
                    controls
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: 'black' }}
                  >
                    <source src="/KSHI.mov" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
              <div className="box aspect-16x9" style={{ marginTop: '12px' }}>
                <div className="box-inner">
                  <video
                    controls
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: 'black' }}
                  >
                    <source src="/COLLEGE.mov" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </AspectSection>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
