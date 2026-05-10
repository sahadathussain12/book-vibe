import { use } from "react";
import BookCard from "../../ui/BookCard";

const booksPromis = fetch('/booksData.json').then((res) => res.json());

const AllBooks = () => {
    const books = use(booksPromis);

    return (
        <BookCard books= {books}></BookCard>
    );
};

export default AllBooks;