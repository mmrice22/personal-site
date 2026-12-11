import "./Button.css";

type ButtonProps = {
  text: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export default function Button({ text, onClick }: ButtonProps) {
  return (
    <button type="button" className="btn" onClick={onClick}>
      {text}
    </button>
  );
}
