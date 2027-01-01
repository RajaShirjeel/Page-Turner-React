import { Link, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div>
      <h2>Something went wrong</h2>
      <p>{error.message}</p>
      <Link to="/">Go back to home page &rarr;</Link>
    </div>
  );
}
