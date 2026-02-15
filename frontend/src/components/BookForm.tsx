import type { BookForm } from "../api/booksApi";
import "../styles/books.css";

type Props = {
  form: BookForm;
  setForm: React.Dispatch<React.SetStateAction<BookForm>>;
  loading: boolean;

  isEditing: boolean;
  titleErr: string;
  authorErr: string;

  onCreate: () => void;
  onUpdate: () => void;
  onCancelEdit: () => void;
  onRefresh: () => void;
};

export default function BookFormComponent({
  form,
  setForm,
  loading,
  isEditing,
  titleErr,
  authorErr,
  onCreate,
  onUpdate,
  onCancelEdit,
  onRefresh,
}: Props) {
  const onChange = (key: keyof BookForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div style={styles.card}>
      <h2 style={{ marginTop: 0 }}>Book Form</h2>

      <div style={styles.formRow}>
        <div style={styles.field}>
          <label style={styles.label}>Title *</label>
          <input
            style={styles.input}
            placeholder="e.g., Atomic Habits"
            value={form.title}
            onChange={(e) => onChange("title", e.target.value)}
          />
          {titleErr && <div style={styles.errText}>{titleErr}</div>}
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Author *</label>
          <input
            style={styles.input}
            placeholder="e.g., James Clear"
            value={form.author}
            onChange={(e) => onChange("author", e.target.value)}
          />
          {authorErr && <div style={styles.errText}>{authorErr}</div>}
        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Description</label>
        <textarea
          style={styles.textarea}
          placeholder="Short description..."
          value={form.description}
          onChange={(e) => onChange("description", e.target.value)}
          rows={3}
        />
      </div>

      <div style={styles.btnRow}>
        {!isEditing ? (
          <button style={styles.primaryBtn} onClick={onCreate} disabled={loading}>
            {loading ? "Working..." : "Add Book"}
          </button>
        ) : (
          <>
            <button style={styles.primaryBtn} onClick={onUpdate} disabled={loading}>
              {loading ? "Working..." : "Update Book"}
            </button>
            <button style={styles.secondaryBtn} onClick={onCancelEdit} disabled={loading}>
              Cancel
            </button>
          </>
        )}

        <button style={styles.secondaryBtn} onClick={onRefresh} disabled={loading}>
          Refresh
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  },
  formRow: { display: "flex", gap: 12, flexWrap: "wrap" },
  field: { flex: 1, minWidth: 240, display: "flex", flexDirection: "column", gap: 6 },
  label: { fontSize: 13, color: "#374151" },
  input: { padding: 10, borderRadius: 10, border: "1px solid #d1d5db", outline: "none" },
  textarea: { padding: 10, borderRadius: 10, border: "1px solid #d1d5db", outline: "none" },
  btnRow: { display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" },
  primaryBtn: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "none",
    background: "#111827",
    color: "#fff",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    background: "#fff",
    cursor: "pointer",
  },
  errText: { color: "#b91c1c", fontSize: 12 },
};
