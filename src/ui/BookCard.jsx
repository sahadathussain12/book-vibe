import { Link } from "react-router-dom";

const BookCard = ({ books }) => {

    return (
        <div className="my-10 max-w-6xl mx-auto px-4">

            <h2 className="text-3xl font-bold text-center mb-10">
                Books
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {books.map((book, index) => (
                    
                    <Link
                        key={index}
                        to={`/booksDetels/${book.bookId}`}
                    >

                        <div className="border border-white rounded-xl bg-white shadow-sm hover:shadow-lg transition duration-300 shadow-xl">

                            {/* Image */}
                            <div className="bg-gray-100 rounded-t-xl p-6 flex justify-center">
                                <img
                                    src={book.image}
                                    alt={book.bookName}
                                    className="h-44 object-contain"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-4">

                                {/* Tags */}
                                <div className="flex gap-2 flex-wrap mb-3">
                                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                                        Young Adult
                                    </span>

                                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                                        Identity
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-semibold">
                                    {book.bookName}
                                </h3>

                                {/* Author */}
                                <p className="text-gray-500 text-sm mt-1">
                                    By : {book.author}
                                </p>

                                {/* Divider */}
                                <div className="border-t my-3"></div>

                                {/* Bottom */}
                                <div className="flex justify-between text-sm text-gray-600">

                                    <span>{book.category || "Fiction"}</span>

                                    <span className="flex items-center gap-1">
                                        {book.rating || "5.0"} ⭐
                                    </span>

                                </div>

                            </div>

                        </div>

                    </Link>
                ))}

            </div>
        </div>
    );
};

export default BookCard;