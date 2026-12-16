import React from "react";
import { Link } from 'react-router-dom';

export default function ItemCard({ item }) {
  return (
    <article className="place-card">
      <div className="card-top">
        <span className="category-tag">{item.category}</span>
        <span className="place-number">#{String(item.id).padStart(2, '0')}</span>
      </div>
      <h2>{item.name}</h2>
      <p className="place-location">⌖ {item.location}</p>
      <p className="card-description">{item.description}</p>
      <Link className="text-link" to={`/items/${item.id}`}>
        Explore place <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
