import "./Button.scss";

import MuiButton from "@mui/material/Button";

const Button = ({
  text,
  onClick,
  type = "button",
}) => {
  return (
    <MuiButton
      variant="contained"
      className="custom-btn"
      onClick={onClick}
      type={type}
    >
      {text}
    </MuiButton>
  );
};

export default Button;