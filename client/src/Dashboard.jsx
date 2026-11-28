import { useEffect, useState } from "react";
import { api } from "./api.js";

const empty = { title: "", author: "", isbn: "", category: "", copies: 1 };

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(empty);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");

  const load = async () => {
    try { setBooks(await api(`/library?q=${encodeURIComponent(q)}`)); }
    catch (e) { setErr(e.message); }
  };
  useEffect(() => { load(); }, [q]);

  const add = async () => {
    setErr("");
    try { await api("/library", { method: "POST", body: { ...form, copies: Number(form.copies) } }); setForm(empty); load(); }
    catch (e) { setErr(e.message); }
  };
  const remove = async (id) => { await api(`/library/${id}`, { method: "DELETE" }); load(); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <section className="panel">
        <h2>Add a book</h2>
        <div className="grid">
          <input placeholder="Title" value={form.title} onChange={set("title")} />
          <input placeholder="Author" value={form.author} onChange={set("author")} />
          <input placeholder="ISBN (10-13 digits)" value={form.isbn} onChange={set("isbn")} />
          <input placeholder="Category" value={form.category} onChange={set("category")} />
          <input placeholder="Copies" type="number" min="1" value={form.copies} onChange={set("copies")} />
          <button onClick={add}>Save book</button>
        </div>
        {err && <p className="error">{err}</p>}
      </section>

      <section className="panel">
        <div className="row"><h2>Catalogue ({books.length})</h2>
          <input placeholder="Search title or author" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {books.length === 0 ? <p className="muted">No books yet. Add your first book above.</p> : (
          <table>
            <thead><tr><th>Title</th><th>Author</th><th>ISBN</th><th>Category</th><th>Copies</th><th></th></tr></thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td><td>{b.author}</td><td>{b.isbn}</td><td>{b.category}</td><td>{b.copies}</td>
                  <td><button className="danger" onClick={() => remove(b._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
