import "./noteItem.css";
import remove from "../../assets/remove-icon.svg";

interface NoteItemProps {
  id: number;
  content: string;
  onRemove: (id: number) => void;
}

const NoteItem = ({ id, content, onRemove }: NoteItemProps) => {
  return (
    <li className="note-item">
      <p className="note-item__content">{content}</p>
      <div className="note-item__remove-btn">
        <img
          src={remove}
          alt="Remove icon"
          className="note-item__remove-img"
          onClick={() => onRemove(id)}
        />
      </div>
    </li>
  );
};

export default NoteItem;
