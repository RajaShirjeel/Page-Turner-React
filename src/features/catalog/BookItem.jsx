export default function BookItem({ book }) {
  return (
    <li>
      <div>
        <img src={book.imageUrl} className="h-60 w-60" alt="book-img" />
      </div>
      <div className="mt-5">
        <p>{book.title}</p>
        <p className="text-slate-600">{book.author}</p>
      </div>
      {book.copiesLeft > 0 ? (
        <p className="mt-3">{book.copiesLeft}</p>
      ) : (
        <p className="mt-3">No copies left</p>
      )}
      {book.copiesLeft > 0 ? (
        <button className="border-none bg-blue-800 text-white px-8 py-2 text-sm rounded-lg mt-2">
          Add to basket
        </button>
      ) : (
        <button className="border-none bg-slate-100 px-8 py-2 text-sm rounded-lg mt-2">
          None left
        </button>
      )}
    </li>
  );
}
