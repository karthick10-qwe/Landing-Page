import "./ErrorMessage.scss";

import { Alert,Container } from "@mui/material";

const ErrorMessage = ({
  message,
}) => {
  return (
    <Container maxWidth="md">
      <div className="error-message">

        <Alert severity="error">
          {message}
        </Alert>

      </div>
    </Container>
  );
};

export default ErrorMessage;