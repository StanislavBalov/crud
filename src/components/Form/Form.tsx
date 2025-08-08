import "./form.css";
import send from "../../assets/send.svg";

interface FormProps {
  note: string;
  onChange: (textNote: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>, textNote: string) => void;
}

const Form = ({ note, onChange, onSubmit }: FormProps) => {
  return (
    <form className="form" onSubmit={(event) => onSubmit(event, note.trim())}>
      <h3 className="form__title">Новая заметка</h3>
      <label htmlFor="note" className="form__lavel visually-hidden">
        Новая заметка
      </label>
      <textarea
        id="note"
        className="form__textarea"
        required
        value={note}
        onChange={(event) => onChange(event.target.value)}
      />
      <button className="form__button" type="submit">
        <img src={send} alt="send" className="form__button-img" />
      </button>
    </form>
  );
};

export default Form;
