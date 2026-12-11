import "./Button.css";

type ButtonProps = {
  text: string;
  variant: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export default function Button({ text, variant, onClick }: ButtonProps) {
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={onClick}>
      {text}
    </button>
  );
}
