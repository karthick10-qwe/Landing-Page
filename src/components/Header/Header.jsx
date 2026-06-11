import "./Header.scss";

import {AppBar,Toolbar,Typography,Button,Container,Box } from "@mui/material";

import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const Header = ({ headerData }) => {
  if (!headerData) return null;

  return (
    <AppBar
      position="sticky"
      elevation={1}
      className="header"
    >
      <Container maxWidth="lg">
        <Toolbar className="header-toolbar">

          {/* Logo */}
          <Box className="logo-container">

            <LocalHospitalIcon
              className="logo-icon"
            />

            <Typography
              variant="h5"
              className="logo"
            >
              {headerData.logo}
            </Typography>

          </Box>

          {/* Navigation Menu */}
          <Box className="menu">

            {headerData.menuItems.map(
              (item, index) => (
                <a
                  key={index}
                  href={
                    item.path === "/"
                      ? "#home"
                      : item.path
                  }
                >
                  {item.label}
                </a>
              )
            )}

          </Box>

          {/* CTA Button */}
          <Button
            variant="contained"
            className="header-btn"
            href="#contact"
          >
            {headerData.ctaButtonText}
          </Button>

        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;