import { useLoaderData } from "react-router";

export default function Catalog() {
  const { books } = useLoaderData();
  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
}
