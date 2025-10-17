import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiEdit2, FiStar } from "react-icons/fi";
import api from "../services/api";
import BookForm from "../components/BookForm";
import toast from "react-hot-toast";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await api.get(`/books/${id}`);
      setBook(response.data.book);
    } catch (error) {
      toast.error("Failed to fetch book details");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBook = async (bookData) => {
    try {
      const response = await api.put(`/books/${id}`, bookData);
      setBook(response.data.book);
      setShowEditForm(false);
      toast.success("Book updated successfully!");
    } catch (error) {
      toast.error("Failed to update book");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!book) return null;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FiStar
        key={i}
        className={`h-6 w-6 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <FiArrowLeft />
        <span>Back to Dashboard</span>
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:w-2/3 p-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
              <button
                onClick={() => setShowEditForm(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <FiEdit2 />
                <span>Edit</span>
              </button>
            </div>

            <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

            <div className="flex items-center mb-4">
              {renderStars(book.rating)}
            </div>

            <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-6">
              {book.genre}
            </span>

            <div className="prose max-w-none">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-700 whitespace-pre-wrap">
                {book.description}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t">
              <p className="text-sm text-gray-500">
                Added on {new Date(book.createdAt).toLocaleDateString()}
              </p>
              {book.updatedAt !== book.createdAt && (
                <p className="text-sm text-gray-500">
                  Last updated on{" "}
                  {new Date(book.updatedAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {showEditForm && (
        <BookForm
          book={book}
          onSubmit={handleUpdateBook}
          onClose={() => setShowEditForm(false)}
        />
      )}
    </div>
  );
};

export default BookDetails;
