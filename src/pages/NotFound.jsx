import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="page-container not-found"><p className="eyebrow">ERROR / 404</p><h1>Lost in the <span className="gradient-text">system.</span></h1><p>This page doesn't exist or may have moved.</p><Link to="/" className="button button-primary"><ArrowLeft size={16} /> Back home</Link></div>;
}