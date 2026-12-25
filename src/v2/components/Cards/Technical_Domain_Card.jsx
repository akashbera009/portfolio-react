// Technical_Domain_Card — v2 port of v1's domain card. Same data shape
// (heading / starting / elements[{name,color,prefix,suffix}] / ending / icon),
// re-skinned for v2's dark glass aesthetic.

import React from 'react';
import './technicalDomainCard.css';

function Technical_Domain_Card({ item }) {
  const { heading, starting, elements, ending, icon } = item;
  return (
    <div className="td-card">
      <div className="td-card-icon">{icon}</div>
      <h4 className="td-card-heading">{heading}</h4>
      <p className="td-card-description">
        {starting}
        {elements && elements.map((el, i) => (
          <span key={i}>
            {el.prefix}
            <span className="td-card-keyword" style={{ color: el.color }}>{el.name}</span>
            {el.suffix}
          </span>
        ))}
        {ending}
      </p>
    </div>
  );
}

export default Technical_Domain_Card;
