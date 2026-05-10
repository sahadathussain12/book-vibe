

import { use, useContext, useState } from "react";
import { useParams } from "react-router-dom";
import BookContext, { BooksContext } from "../../component/contex/BookContex";


const booksPromis = fetch('/booksData.json').then((res) => res.json());

const BooksDetels = () => {

    const { bookId } = useParams();

    const books = use(booksPromis);

    const expectedBook = books.find(
        book => book.bookId == bookId
    );
    
    console.log(expectedBook);
    
    
   const { marksAsRead, handleWishList } = useContext(BooksContext);
    console.log(marksAsRead,handleWishList,'bookcontext');
    
   
    
   
   
        const {bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing} = expectedBook

    return (
      <div className="flex flex-col md:flex-row gap-12 p-8 bg-white rounded-2xl max-w-7xl mx-auto my-10 font-sans border border-gray-100">
    
    {/* Left Side: Image Figure */}
    <figure className="bg-gray-100 rounded-3xl p-12 flex justify-center items-center flex-1 max-w-xl">
        <img
            src={image}
            alt={bookName}
            className="max-w-[380px] w-full h-auto drop-shadow-2xl object-contain rounded-lg"
        />
    </figure>

    {/* Right Side: Card Body / Details */}
    <div className="flex-1 flex flex-col">
        {/* Title and Author */}
        <h2 className="text-4xl font-bold font-serif mb-2 text-gray-900">{bookName}</h2>
        <p className="text-xl font-medium text-gray-700 mb-4">By : {author}</p>
        
        <hr className="border-gray-200 mb-3" />
        <p className="text-xl font-medium text-gray-700 mb-3">{category}</p>
        <hr className="border-gray-200 mb-5" />

        {/* Review Section */}
        <p className="leading-relaxed mb-6 text-gray-800">
            <span className="font-bold">Review : </span> 
            {review}
        </p>

        {/* Tags Section */}
        <div className="flex items-center gap-4 mb-6">
            <span className="font-bold text-gray-900">Tag</span>
            <div className="flex gap-3 flex-wrap">
                {tags.map((tag, index) => (
                    <span 
                        key={index} 
                        className="text-[#23BE0A] bg-[#23BE0A0D] px-4 py-2 rounded-full font-bold text-sm"
                    >
                        #{tag}
                    </span>
                ))}
            </div>
        </div>

        <hr className="border-gray-200 mb-6" />

        {/* Info Grid (Pages, Publisher, etc.) */}
        <div className="space-y-3 mb-8 flex-grow">
            <div className="grid grid-cols-2 max-w-sm">
                <span className="text-gray-500">Number of Pages:</span>
                <span className="font-bold text-gray-900">{totalPages}</span>
            </div>
            <div className="grid grid-cols-2 max-w-sm">
                <span className="text-gray-500">Publisher:</span>
                <span className="font-bold text-gray-900">{publisher || "N/A"}</span>
            </div>
            <div className="grid grid-cols-2 max-w-sm">
                <span className="text-gray-500">Year of Publishing:</span>
                <span className="font-bold text-gray-900">{yearOfPublishing || "N/A"}</span>
            </div>
            <div className="grid grid-cols-2 max-w-sm">
                <span className="text-gray-500">Rating:</span>
                <span className="font-bold text-gray-900">{rating || "N/A"}</span>
            </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
            <button onClick={()=>marksAsRead(expectedBook)} className="px-8 py-3 border border-gray-300 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all">
             Books as Read
            </button>
            <button onClick={()=>handleWishList(expectedBook)} className="px-8 py-3 bg-[#50B1C9] text-white rounded-xl font-bold text-lg hover:bg-[#459fb5] transition-all">
               add to Wishlist
            </button>
        </div>
    </div>
</div>

    );
};

export default BooksDetels;