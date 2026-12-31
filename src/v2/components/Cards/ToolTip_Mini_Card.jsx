// ToolTip_Mini_Card — v2 copy of v1's social-link hover card.
// On hover, the icon button reveals a floating card with avatar, handle, and
// a short meta line. Same UX as v1; v2 owns this file so v2 styling can evolve
// without touching v1.

import React from 'react';
import './toolTipMiniCard.css';

function ToolTip_Mini_Card({ item }) {
  return (
    <div className="tooltip-container">
      <a
        className="tooltip"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="tooltip-profile">
          <div className="tooltip-user">
            <div className="tooltip-img-wrap">
              <img
                className="tooltip-img"
                src={item.tool_tip_image}
                alt={item.tool_tip_image_alt || item.platform_name}
              />
            </div>
            <div className="tooltip-details">
              <div className="tooltip-name">{item.toolTip_name}</div>
              <div className="tooltip-username">{item.username}</div>
            </div>
          </div>
          <div className="tooltip-about">{item.meta}</div>
        </div>
      </a>

      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tooltip-icon"
      >
        <div className="layer">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span className="fab">{item.deskTop_Icon}</span>
        </div>
        <div className="tooltip-label">{item.platform_name}</div>
      </a>
    </div>
  );
}

export default ToolTip_Mini_Card;
