import "./SectionHeader.scss";

import { Box,Typography } from "@mui/material";

const SectionHeader = ({
  title,
  subtitle,
}) => {
  return (
    <Box className="section-header">

      <Typography
        variant="h3"
        className="section-title"
      >
        {title}
      </Typography>

      <Typography
        variant="body1"
        className="section-subtitle"
      >
        {subtitle}
      </Typography>

    </Box>
  );
};

export default SectionHeader;