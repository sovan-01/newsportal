import React from 'react';
import { Link } from 'react-router-dom';

const Unable = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white shadow-lg rounded-lg p-10 text-center max-w-md">
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Access Denied
        </h1>

        <p className="text-gray-600 mb-6">
          You do not have permission to access this page.
        </p>

        <Link
          to="/dashboard"
          className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
        >
          Go Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Unable;
