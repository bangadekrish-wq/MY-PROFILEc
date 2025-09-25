import React from 'react';

export default function AspectSection({ title, aspect = '16:9', children, wrap = true, className = '' }) {
  const cls = aspect === '9:16' ? 'aspect-9x16' : 'aspect-16x9';
  return (
    <section className={`section ${className}`.trim()}>
      <h2>{title}</h2>
      {wrap ? (
        <div className={`box ${cls}`}>
          <div className="box-inner">
            {children || `${title} (${aspect})`}
          </div>
        </div>
      ) : (
        children
      )}
    </section>
  );
}


