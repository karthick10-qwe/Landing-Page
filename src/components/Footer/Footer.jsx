import "./Footer.scss";

import { Container,Grid,Typography,Box,IconButton } from "@mui/material";

import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const Footer = ({ footerData }) => {
  if (!footerData) return null;

  return (
    <footer className="footer">
      <Container maxWidth="lg">

        <Grid
          container
          spacing={5}
        >

          {/* Company Info */}

          <Grid
            item
            xs={12}
            md={4}
          >
            <Box className="footer-brand">

              <div className="footer-logo">

                <LocalHospitalIcon />

                <Typography variant="h5">
                  {footerData.companyName}
                </Typography>

              </div>

              <Typography className="footer-description">
                {footerData.description}
              </Typography>

              <Typography className="footer-email">
                {footerData.email}
              </Typography>

            </Box>
          </Grid>

          {/* Quick Links */}

          <Grid
            item
            xs={12}
            md={4}
          >
            <Typography
              variant="h6"
              className="footer-heading"
            >
              Quick Links
            </Typography>

            <ul className="footer-links">

              {footerData.quickLinks?.map(
                (link, index) => (
                  <li key={index}>
                    <a
                      href={`#${link.toLowerCase()}`}
                    >
                      {link}
                    </a>
                  </li>
                )
              )}

            </ul>
          </Grid>

          {/* Social Links */}

          <Grid
            item
            xs={12}
            md={4}
          >
            <Typography
              variant="h6"
              className="footer-heading"
            >
              Follow Us
            </Typography>

            <Box className="social-icons">

              <IconButton
                component="a"
                href={
                  footerData.socialLinks
                    ?.facebook
                }
                target="_blank"
              >
                <FacebookIcon />
              </IconButton>

              <IconButton
                component="a"
                href={
                  footerData.socialLinks
                    ?.linkedin
                }
                target="_blank"
              >
                <LinkedInIcon />
              </IconButton>

              <IconButton
                component="a"
                href={
                  footerData.socialLinks
                    ?.twitter
                }
                target="_blank"
              >
                <TwitterIcon />
              </IconButton>

              <IconButton
                component="a"
                href={
                  footerData.socialLinks
                    ?.instagram
                }
                target="_blank"
              >
                <InstagramIcon />
              </IconButton>

            </Box>
          </Grid>

        </Grid>

        <div className="footer-bottom">
          © {new Date().getFullYear()}
          {" "}
          AI Healthcare.
          All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
};

export default Footer;