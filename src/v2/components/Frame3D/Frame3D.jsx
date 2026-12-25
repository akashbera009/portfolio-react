// Frame3D — a polished, tilted-card frame for an image at 3:4 aspect ratio.
// Used in About hero. Subtle perspective + drop shadow + inner highlight so
// the photo reads as a physical print rather than a flat image.

import React from 'react';
import './frame3D.css';

function Frame3D({ src, alt = '', accentColor }) {
  const style = accentColor ? { '--frame3d-accent': accentColor } : undefined;
  return (
    <div className="frame3d-perspective" style={style}>
      <div className="frame3d-card">
        <div className="frame3d-highlight" aria-hidden="true" />
        <img src={src} alt={alt} className="frame3d-img" loading="lazy" />
      </div>
    </div>
  );
}

export default Frame3D;
