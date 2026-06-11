import "./Newsletter.scss";

import { Formik } from "formik";

import { Container,TextField,Button,Typography,Box,Paper } from "@mui/material";

import * as Yup from "yup";

const newsletterSchema = Yup.object({
  email: Yup.string()
    .email("Enter valid email")
    .required("Email is required"),
});

const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <Container maxWidth="md">

        <Paper
          elevation={3}
          className="newsletter-card"
        >

          <Typography
            variant="h4"
            className="newsletter-title"
          >
            Stay Updated
          </Typography>

          <Typography
            variant="body1"
            className="newsletter-subtitle"
          >
            Subscribe to receive healthcare tips,
            wellness updates, and AI Healthcare
            announcements directly to your inbox.
          </Typography>

          <Formik
            initialValues={{
              email: "",
            }}
            validationSchema={
              newsletterSchema
            }
            onSubmit={(
              values,
              { resetForm }
            ) => {
              console.log(values);

              alert(
                "Newsletter Subscribed Successfully"
              );

              resetForm();
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <form
                onSubmit={handleSubmit}
              >
                <Box className="newsletter-form">

                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.email &&
                      Boolean(errors.email)
                    }
                    helperText={
                      touched.email &&
                      errors.email
                    }
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                  >
                    Subscribe
                  </Button>

                </Box>
              </form>
            )}
          </Formik>

        </Paper>

      </Container>
    </section>
  );
};

export default Newsletter;