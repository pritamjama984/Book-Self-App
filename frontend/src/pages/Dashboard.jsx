import { useState, useEffect } from "react";
import { FiPlus, FiDownload } from "react-icons/fi";
import api from "../services/api";
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";
import SearchBar from "../components/SearchBar";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("All");

  useEffect(() => {
    fetchBooks();
  }, [searchTerm, genre]);

  const fetchBooks = async () => {
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (genre !== "All") params.append("genre", genre);

      const response = await api.get(`/books?${params}`);
      setBooks(response.data.books);
    } catch (error) {
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const response = await api.post("/books", bookData);
      setBooks([response.data.book, ...books]);
      setShowForm(false);
      toast.success("Book added successfully!");
    } catch (error) {
      toast.error("Failed to add book");
    }
  };

  const handleDeleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await api.delete(`/books/${id}`);
      setBooks(books.filter((book) => book._id !== id));
      toast.success("Book deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete book");
    }
  };

  const handleToggleFavorite = async (id) => {
    try {
      const response = await api.patch(`/books/${id}/favorite`);
      setBooks(
        books.map((book) => (book._id === id ? response.data.book : book))
      );
      toast.success("Updated favorite status!");
    } catch (error) {
      toast.error("Failed to update favorite");
    }
  };

  const exportBooks = () => {
    const dataStr = JSON.stringify(books, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

    const exportFileDefaultName = `bookshelf_${
      new Date().toISOString().split("T")[0]
    }.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();

    toast.success("Books exported successfully!");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Bookshelf</h1>
        <div className="flex space-x-3">
          <button
            onClick={exportBooks}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <FiDownload />
            <span>Export</span>
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FiPlus />
            <span>Add Book</span>
          </button>
        </div>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        genre={genre}
        setGenre={setGenre}
      />

      {books.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No books found. Start by adding your first book!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              onDelete={handleDeleteBook}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}

      {showForm && (
        <BookForm onSubmit={handleAddBook} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
};

export default Dashboard;
