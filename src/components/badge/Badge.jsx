import "./Badge.css";

const Badge = ({ text, variant, additionalStyles }) => {
  return <div className={`badge badge-${variant}`} style={additionalStyles}>{text}</div>;
};

export default Badge;
