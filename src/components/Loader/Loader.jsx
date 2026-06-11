import "./Loader.scss";

import { Box,CircularProgress,Typography } from "@mui/material";

const Loader = () => {
  return (
    <Box className="loader">

      <CircularProgress size={60} />

      <Typography
        variant="h6"
        mt={2}
      >
        Loading Healthcare Platform...
      </Typography>

    </Box>
  );
};

export default Loader;