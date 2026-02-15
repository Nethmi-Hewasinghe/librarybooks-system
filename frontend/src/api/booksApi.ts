export type Book = {
  id: number;
  title: string;
  author: string;
  description: string;
};

export type BookForm = {
  title: string;
  author: string;
  description: string;
};

const API = "https://localhost:7127/api/Books";

function getToken(): string | null {
  return localStorage.getItem("token");
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse(res: Response) {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed (HTTP ${res.status})`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export async function getBooks(): Promise<Book[]> {
  const res = await fetch(API, {
    headers: authHeaders(),
  });
  return await handleResponse(res);
}

export async function createBook(book: BookForm) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(book),
  });

  return await handleResponse(res);
}

export async function updateBook(id: number, book: BookForm) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(book),
  });

  return await handleResponse(res);
}

export async function deleteBook(id: number) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  return await handleResponse(res);
}
