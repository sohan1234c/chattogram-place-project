import React from "react";
import { Link, useParams } from 'react-router-dom';
import { items } from '../data/items.js';

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((place) => place.id === Number(id));

  if (!item) {
    return (
      <section className="not-found detail-not-found">
        <p className="eyebrow">PLACE NOT FOUND</p>
        <h1>We couldn't find that place.</h1>
        <p>Please choose a place from the collection.</p>
        <Link className="button button-primary" to="/items">Back to places</Link>
      </section>
    );
  }

  return (
    <section className="detail-wrap">
      <Link className="back-link" to="/items">← Back to the list</Link>
      <article className="detail-card">
        <div className="detail-banner">
          <span className="category-tag">{item.category}</span>
          <span className="detail-number">PLACE {String(item.id).padStart(2, '0')}</span>
          <div className="detail-banner-shape"></div>
        </div>
        <div className="detail-content">
          <p className="eyebrow">A CHATTogram DESTINATION</p>
          <h1>{item.name}</h1>
          <p className="detail-location">⌖ {item.location}</p>
          <p className="detail-description">{item.description}</p>
          <div className="detail-info">
            <div><span className="info-label">CATEGORY</span><strong>{item.category}</strong></div>
            <div><span className="info-label">BEST FOR</span><strong>{item.bestFor}</strong></div>
            <div><span className="info-label">LOCATION</span><strong>{item.location}</strong></div>
          </div>
          <Link className="button button-primary" to="/items">Back to all places</Link>
        </div>
      </article>
    </section>
  );
}
