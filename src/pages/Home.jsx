import React from "react";
import { Link } from 'react-router-dom';
import { items } from '../data/items.js';

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">DISCOVER THE PORT CITY</p>
        <h1>Find a place to<br /><span>fall in love with.</span></h1>
        <p className="hero-copy">
          From sea views to green hills, explore a small collection of interesting
          places in Chattogram, Bangladesh.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/items">Explore places <span>→</span></Link>
          <Link className="button button-light" to="/about">About this project</Link>
        </div>
        <div className="hero-count">
          <strong>{items.length}</strong>
          <span>places in this collection</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Decorative illustration of hills and the sea" role="img">
        <div className="sun"></div>
        <div className="hill hill-back"></div>
        <div className="hill hill-front"></div>
        <div className="sea"></div>
        <div className="art-caption">CHITTAGONG · BANGLADESH</div>
      </div>
    </section>
  );
}
