import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">ERROR 404</p>
      <h1>This page does not exist.</h1>
      <p>The address may be incorrect, or the page may have moved.</p>
      <Link className="button button-primary" to="/">Go home</Link>
    </section>
  );
}
