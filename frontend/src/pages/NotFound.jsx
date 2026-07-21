import React from "react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="max-w-md mx-auto text-center py-20 px-4 space-y-6">
      <span className="text-6xl block animate-bounce">💄</span>
      <h1 className="text-4xl font-extrabold text-neutral-800 dark:text-neutral-100">404 - Page Not Found</h1>
      <p className="text-xs text-neutral-500 leading-relaxed">
        The luxury beauty resource you are looking for has been moved or does not exist. Check the URL spelling details.
      </p>
      <div>
        <Link to="/" className="inline-block bg-gold-rose text-white text-xs font-semibold px-8 py-3 rounded-full transition-all">
          Go Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
