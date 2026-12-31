const API_ENDPOINT = `http://localhost:3000`;

export async function getBooks() {
  const res = await fetch(`${API_ENDPOINT}/books`);

  if (!res.ok)
    throw new Error("Error while fetching the books, please try again!");

  const data = await res.json();

  return data;
}

export async function getLoan(id) {
  const res = await fetch(`${API_ENDPOINT}/loans/${id}`);

  if (!res.ok) throw new Error(`Error while fetching loan with id ${id}`);

  const data = await res.json();

  return data;
}

export async function createLoan(newLoan) {
  const res = await fetch(`${API_ENDPOINT}/loans`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newLoan),
  });

  if (!res.ok)
    throw new Error("Error while creating the loan, please try again!");

  const data = await res.json();

  return data;
}

export async function extendLoan(id, dueDate) {
  const res = await fetch(`${API_ENDPOINT}/loans/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ dueDate }),
  });

  if (!res.ok) {
    throw new Error(`Error while updating the loan, please try again!`);
  }

  const data = await res.json();

  return data;
}
