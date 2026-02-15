import type { Book } from "../api/booksApi";
import "../styles/bookList.css";

type Props = {
  books: Book[];
  loading: boolean;
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
};

export default function BookList({ books, loading, onEdit, onDelete }: Props) {
  if (loading) {
    return <div className="muted">Loading...</div>;
  }

  if (!books.length) {
    return <div className="muted">No books found. Add your first book.</div>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th style={{ width: "26%" }}>Title</th>
            <th style={{ width: "18%" }}>Author</th>
            <th>Description</th>
            <th style={{ width: 160, textAlign: "right" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td className="cell-strong">{b.title}</td>
              <td className="cell-muted">{b.author}</td>
              <td className="cell-desc">{b.description || <span className="cell-muted">—</span>}</td>
              <td>
                <div className="actions">
                  <button className="btn btn-secondary" onClick={() => onEdit(b)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => onDelete(b.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <div className="mobile-cards">
        {books.map((b) => (
          <div className="mcard" key={b.id}>
            <div className="mcard-top">
              <div>
                <div className="mcard-title">{b.title}</div>
                <div className="mcard-meta">by {b.author}</div>
              </div>
              <div className="mcard-actions">
                <button className="btn btn-secondary" onClick={() => onEdit(b)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(b.id)}>
                  Delete
                </button>
              </div>
            </div>
            {b.description && <div className="mcard-desc">{b.description}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
