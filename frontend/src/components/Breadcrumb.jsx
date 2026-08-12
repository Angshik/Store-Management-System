import { Link } from "react-router-dom";

export default function Breadcrumb({ crumbs }) {
  return (
    <div className="px-4 pt-4 pb-2 text-sm">
      {crumbs.map((crumb, i) => (
        <span key={i}>
          {crumb.to ? (
            <Link to={crumb.to} className="text-blue-600 underline hover:text-blue-700">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-gray-500">{crumb.label}</span>
          )}
          {i < crumbs.length - 1 && <span className="text-gray-400 mx-2">/</span>}
        </span>
      ))}
    </div>
  );
}
