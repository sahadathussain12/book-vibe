import { useContext } from "react";
import { BooksContext } from "../contex/BookContex";
import { FiMapPin, FiUsers, FiFileText } from "react-icons/fi"; // React Icons theke Feather icons nilam

const ListtedReadList = () => {
  const { sroredBook } = useContext(BooksContext);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {sroredBook.map((book) => (
        <div
          key={book.bookId}
          className="flex flex-col md:flex-row gap-8 bg-white shadow-sm rounded-2xl p-6 border border-gray-100"
        >
          {/* Book Image Section */}
          <div className="w-full md:w-60 h-64 bg-gray-100 flex items-center justify-center rounded-2xl overflow-hidden">
            <img
              src={book.image}
              alt={book.bookName}
              className="h-48 w-36 object-cover shadow-lg rounded-md"
            />
          </div>

          {/* Book Info Section */}
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{book.bookName}</h2>
              <p className="text-gray-600 font-medium mt-1 text-lg">By : {book.author}</p>
            </div>

            {/* Tags & Year of Publishing */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="font-bold text-gray-900">Tag</span>
                {book.tags?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[#23BE0A] bg-green-50 px-4 py-1 rounded-full text-sm font-semibold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <FiMapPin className="text-xl" />
                <span className="text-base">Year of Publishing: {book.year}</span>
              </div>
            </div>

            {/* Publisher & Pages Info */}
            <div className="flex flex-wrap gap-8 text-gray-500 border-b border-gray-200 pb-5">
              <div className="flex items-center gap-3">
                <FiUsers className="text-xl" />
                <span className="text-base">Publisher: {book.publisher}</span>
              </div>
              <div className="flex items-center gap-3">
                <FiFileText className="text-xl" />
                <span className="text-base">Page {book.pages}</span>
              </div>
            </div>

            {/* Categories, Rating and Button */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="bg-blue-100 text-[#328EFF] px-5 py-2 rounded-full text-sm font-medium">
                Category: {book.category}
              </span>

              <span className="bg-orange-100 text-[#FFAC33] px-5 py-2 rounded-full text-sm font-medium">
                Rating: {book.rating}
              </span>

              <button className="bg-[#23BE0A] text-white px-7 py-2.5 rounded-full font-bold text-base hover:bg-green-700 transition-all duration-300">
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListtedReadList;