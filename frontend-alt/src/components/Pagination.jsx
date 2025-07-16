// src/components/Pagination.jsx
import { Link } from "react-router-dom";

const Pagination = ({ page, pages }) => {
  if (pages <= 1) return null;

  return (
    <div className="flex justify-center mt-8 space-x-2">
      {[...Array(pages).keys()].map((x) => (
        <Link
          key={x + 1}
          to={`/?page=${x + 1}`}
          className={`px-4 py-2 rounded border ${
            x + 1 === page
              ? "bg-purple-600 text-white"
              : "bg-white text-purple-700 hover:bg-purple-100"
          }`}
        >
          {x + 1}
        </Link>
      ))}
    </div>
  );
};

export default Pagination;
