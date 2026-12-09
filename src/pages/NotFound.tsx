import { Link } from "react-router";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-[80svh] place-content-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-6xl md:text-8xl">Off the map.</h1>
      <p className="mt-4 text-mist">This page doesn't exist, but the rest of the range does.</p>
      <Link to="/" className="btn btn-primary mx-auto mt-8">Back home</Link>
    </main>
  );
}
