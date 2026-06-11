import "./Hero.scss";

import { Container,Grid,Typography,Box } from "@mui/material";

import Button from "../Button/Button";

const Hero = ({ heroData }) => {
  if (!heroData) return null;

  const handleScrollToContact = () => {
    const section =
      document.getElementById("contact");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="hero"
      id="home"
    >
      <Container maxWidth="lg">

        <Grid
          container
          spacing={6}
          alignItems="center"
        >

          <Grid
            item
            xs={12}
            md={6}
          >

            <Typography
              variant="h2"
              className="hero-title"
            >
              {heroData.title}
            </Typography>

            <Typography
              variant="body1"
              className="hero-subtitle"
            >
              {heroData.subtitle}
            </Typography>

            <Button
              text={heroData.buttonText}
              onClick={
                handleScrollToContact
              }
            />

          </Grid>

          <Grid
            item
            xs={12}
            md={6}
          >

            <Box className="hero-image">

              <img
                src={heroData.image}
                alt={heroData.title}
              />

            </Box>

          </Grid>

        </Grid>

      </Container>
    </section>
  );
};

export default Hero;