import { Link } from "react-router-dom";

export default function NoteCard({ note, onDelete }) {
  return (
    <div className="card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <div className="actions">
        <Link to={`/edit/${note.id}`} className="btn">Edit</Link>
        <button className="btn danger" onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}