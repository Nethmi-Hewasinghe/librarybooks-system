import { useEffect, useMemo, useState } from "react";
import NavBar from "../components/NavBar";
import BookFormComponent from "../components/BookForm";
import BookList from "../components/BookList";
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
  type Book,
  type BookForm,
} from "../api/booksApi";

import "../styles/books.css";

export default function BooksPage() {

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<BookForm>({
    title: "",
    author: "",
    description: "",
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const isEditing = useMemo(() => editingId !== null, [editingId]);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [titleErr, setTitleErr] = useState("");
  const [authorErr, setAuthorErr] = useState("");

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const validate = () => {
    let ok = true;
    setTitleErr("");
    setAuthorErr("");

    if (!form.title.trim()) {
      setTitleErr("Title is required");
      ok = false;
    }
    if (!form.author.trim()) {
      setAuthorErr("Author is required");
      ok = false;
    }
    return ok;
  };

  const loadBooks = async () => {
    setLoading(true);
    resetMessages();
    try {
      setBooks(await getBooks());
    } catch (e: any) {
      setError(e?.message ?? "Failed to load books.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const startEdit = (b: Book) => {
    resetMessages();
    setEditingId(b.id);
    setForm({
      title: b.title ?? "",
      author: b.author ?? "",
      description: b.description ?? "",
    });
    setTitleErr("");
    setAuthorErr("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ title: "", author: "", description: "" });
    setTitleErr("");
    setAuthorErr("");
    resetMessages();
  };

  const onCreate = async () => {
    resetMessages();
    if (!validate()) return;

    setLoading(true);
    try {
      await createBook(form);
      setSuccess("Book added successfully.");
      setForm({ title: "", author: "", description: "" });
      await loadBooks();
    } catch (e: any) {
      setError(e?.message ?? "Create failed.");
    } finally {
      setLoading(false);
    }
  };

  const onUpdate = async () => {
    resetMessages();
    if (editingId === null) return;
    if (!validate()) return;

    setLoading(true);
    try {
      await updateBook(editingId, form);
      setSuccess("Book updated successfully.");
      setEditingId(null);
      setForm({ title: "", author: "", description: "" });
      await loadBooks();
    } catch (e: any) {
      setError(e?.message ?? "Update failed.");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id: number) => {
    resetMessages();
    if (!window.confirm("Delete this book?")) return;

    setLoading(true);
    try {
      await deleteBook(id);
      setSuccess("Book deleted.");
      await loadBooks();
    } catch (e: any) {
      setError(e?.message ?? "Delete failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBar />

      <main className="books-wrap">
        <header className="books-header">
          <div>
            <h1 className="books-title">Books</h1>
            <p className="books-subtitle">
              Welcome, Manage your library records.
            </p>
          </div>

          <button className="btn btn-secondary" onClick={loadBooks} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </header>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <section className="card">
          <div className="card-title">Book Details</div>
          <BookFormComponent
            form={form}
            setForm={setForm}
            loading={loading}
            isEditing={isEditing}
            titleErr={titleErr}
            authorErr={authorErr}
            onCreate={onCreate}
            onUpdate={onUpdate}
            onCancelEdit={cancelEdit}
            onRefresh={loadBooks}
          />
        </section>

        <section className="card">
          <div className="card-title">Library</div>
          <BookList books={books} loading={loading} onEdit={startEdit} onDelete={onDelete} />
        </section>
      </main>
    </>
  );
}
