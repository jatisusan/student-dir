import "./Button.css";

const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "default",
  additionalStyles,
}) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
      style={additionalStyles}
    >
      {children}
    </button>
  );
};

export default Button;
