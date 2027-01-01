import { getBooks } from "../../services/apiLibrary";

export default async function catalogLoader() {
  return { books: await getBooks() };
}
