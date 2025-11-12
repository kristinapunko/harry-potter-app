import React from 'react';
import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-[#fffaf5] rounded-2xl border  border-[#ac9c8b] text-center p-4 lg:p-8">
      <h1 className="text-2xl lg:text-5xl font-bold text-[#ac9c8b] mb-4 drop-shadow-sm">
        Oops! Something went wrong
      </h1>
      <p className="text-lg text-[#8c7a6b] mb-8 max-w-md">
        It seems the page you're looking for got lost. Try clicking one of the buttons below.
      </p>

      <div className="flex flex-row gap-2 lg:gap-6">
        <Link
          to="/spells"
          className="rounded-2xl bg-[#f6dbc6] text-[#8c7a6b] font-semibold px-4 lg:px-8 py-2 lg:py-4 hover:bg-[#ac9c8b] hover:text-white transition-all duration-300 shadow-md hover:shadow-xl"
        >
          Return to Spells
        </Link>

        <Link
          to="/characters"
          className="rounded-2xl bg-[#f6dbc6] text-[#8c7a6b] font-semibold px-4 lg:px-8 py-2 lg:py-4 hover:bg-[#ac9c8b] hover:text-white transition-all duration-300 shadow-md hover:shadow-xl"
        >
          Go to Characters
        </Link>
      </div>

    </div>
  );
};

export default ErrorPage;
