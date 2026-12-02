import React from "react";
import { Link } from "@tanstack/react-router";
import { Seo } from "../../components/Seo";

export const NotFound: React.FC = () => (
  <>
    <Seo title="Page not found" path="/404" noindex />
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="mb-10 mt-6 md:pt-6 lg:w-2/3">
          <h1 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight text-base-content mb-4">
            Page not found
          </h1>
          <p className="text-base-content/70 mb-8">
            That page doesn't exist or has moved.
          </p>
          <div className="flex gap-4">
            <Link to="/" className="btn btn-primary">Home</Link>
            <Link to="/portfolio" className="btn btn-outline">Portfolio</Link>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default NotFound;
