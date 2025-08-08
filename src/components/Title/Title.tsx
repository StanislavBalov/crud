import refresh from "../../assets/refresh.svg";
import "./title.css";

interface TitleProps {
  onRefresh: () => void;
}

const Title = ({ onRefresh }: TitleProps) => {
  return (
    <div className="title">
      <h1 className="title__text">Notes</h1>
      <div className="title__btn" onClick={onRefresh}>
        <img
          className="title__refresh-btn"
          src={refresh}
          alt="Refresh button"
        />
      </div>
    </div>
  );
};

export default Title;
