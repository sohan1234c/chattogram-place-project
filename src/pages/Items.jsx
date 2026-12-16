import React from "react";
import { useState } from 'react';
import { items } from '../data/items.js';
import ItemCard from '../components/ItemCard.jsx';

export default function Items() {
  const [searchText, setSearchText] = useState('');

  const filteredItems = items.filter((item) => {
    const search = searchText.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search)
    );
  });

  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">THE COLLECTION</p>
        <h1>Places in Chattogram</h1>
        <p>Search by place name, category or location.</p>
      </div>

      <label className="search-label" htmlFor="place-search">Search places</label>
      <input
        id="place-search"
        className="search-input"
        type="search"
        placeholder="Try “beach”, “museum” or “Patenga”..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <p className="count-line">
        Showing <strong>{filteredItems.length}</strong> of <strong>{items.length}</strong> places
      </p>

      {filteredItems.length > 0 ? (
        <div className="card-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">⌕</span>
          <h2>Nothing found</h2>
          <p>No places match “{searchText}”. Try another search.</p>
          <button className="button button-primary" onClick={() => setSearchText('')}>Clear search</button>
        </div>
      )}
    </section>
  );
}
