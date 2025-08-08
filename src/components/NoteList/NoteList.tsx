import NoteItem from "../NoteItem/NoteItem";
import type { Note } from "../models/Note";
import "./noteList.css";

interface NoteListProps {
  list: Note[];
  onRemove: (id: number) => void;
}

const NoteList = ({ list, onRemove }: NoteListProps) => {
  const notes = list.map((element: Note) => {
    return (
      <NoteItem
        key={element.id}
        id={element.id}
        content={element.content}
        onRemove={onRemove}
      />
    );
  });

  return <ul className="note-list">{notes}</ul>;
};

export default NoteList;
