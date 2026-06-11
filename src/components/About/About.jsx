import "./About.scss";

import { Container,Typography,Paper } from "@mui/material";

const About = ({ aboutData }) => {
  if (!aboutData) return null;

  return (
    <section
      className="about-section"
      id="about"
    >
      <Container maxWidth="lg">

        <Paper
          elevation={2}
          className="about-card"
        >

          <Typography
            variant="h3"
            className="about-title"
          >
            {aboutData.heading}
          </Typography>

          <Typography
            variant="body1"
            className="about-description"
          >
            {aboutData.description}
          </Typography>

        </Paper>

      </Container>
    </section>
  );
};

export default About;