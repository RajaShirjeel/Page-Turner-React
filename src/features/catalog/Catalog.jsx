import { useLoaderData } from "react-router";
import BookItem from "./BookItem";

export default function Catalog() {
  const { books } = useLoaderData();
  return (
    <ul className="grid grid-cols-2 gap-5 md:grid-cols-5">
      {books.map((book) => (
        <BookItem book={book} key={book.id} />
      ))}
    </ul>
  );
}
