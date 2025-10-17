import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiHeart, FiStar } from "react-icons/fi";

const BookCard = ({ book, onDelete, onToggleFavorite }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FiStar
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/book/${book._id}`}>
        <img
          src={book.imageUrl}
          alt={book.title}
          className="w-full h-64 object-cover"
        />
      </Link>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {book.title}
          </h3>
          <button
            onClick={() => onToggleFavorite(book._id)}
            className="text-red-500 hover:text-red-600"
          >
            <FiHeart
              className={`h-5 w-5 ${book.isFavorite ? "fill-current" : ""}`}
            />
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-2">by {book.author}</p>

        <div className="flex items-center mb-2">{renderStars(book.rating)}</div>

        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-3">
          {book.genre}
        </span>

        <p className="text-gray-700 text-sm line-clamp-2 mb-4">
          {book.description}
        </p>

        <div className="flex justify-between">
          <Link
            to={`/book/${book._id}`}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
          >
            <FiEdit2 className="h-4 w-4" />
            <span>Edit</span>
          </Link>

          <button
            onClick={() => onDelete(book._id)}
            className="flex items-center space-x-1 text-red-600 hover:text-red-700"
          >
            <FiTrash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
