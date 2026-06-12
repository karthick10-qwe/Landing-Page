import "./ContactForm.scss";

import { Formik } from "formik";

import {
  Container,
  Grid,
  TextField,
  MenuItem,
  Button,
  Typography,
  Paper,
} from "@mui/material";

import { contactValidationSchema } from "../../utils/validation";

const ContactForm = () => {
  return (
    <section
      className="contact-section"
      id="contact"
    >
      <Container maxWidth="lg">
        <div className="section-heading">
          <Typography
            variant="h3"
            className="contact-title"
          >
            Contact Us
          </Typography>

          <Typography
            className="contact-subtitle"
          >
            Get in touch with our healthcare team.
          </Typography>
        </div>

        <Grid container justifyContent="center">
          <Grid item xs={12}>
            <Paper className="contact-card">
              <Formik
                initialValues={{
                  fullName: "",
                  email: "",
                  phone: "",
                  subject: "",
                  department: "",
                  preferredContact: "",
                  message: "",
                }}
                validationSchema={
                  contactValidationSchema
                }
                onSubmit={(
                  values,
                  { resetForm }
                ) => {
                  console.log(values);

                  alert(
                    "Form Submitted Successfully"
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
                  <form onSubmit={handleSubmit}>
                    <Grid
                      container
                      spacing={3}
                    >
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          required
                          label="Full Name"
                          name="fullName"
                          value={values.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.fullName &&
                            Boolean(errors.fullName)
                          }
                          helperText={
                            touched.fullName &&
                            errors.fullName
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          required
                          type="email"
                          label="Email"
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
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          required
                          type="tel"
                          label="Phone"
                          name="phone"
                          value={values.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.phone &&
                            Boolean(errors.phone)
                          }
                          helperText={
                            touched.phone &&
                            errors.phone
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          required
                          label="Subject"
                          name="subject"
                          value={values.subject}
                          onChange={handleChange}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          select
                          fullWidth
                          required
                          label="Department"
                          name="department"
                          value={values.department}
                          onChange={handleChange}
                        >
                          <MenuItem value="General Inquiry">
                            General Inquiry
                          </MenuItem>

                          <MenuItem value="Appointment Booking">
                            Appointment Booking
                          </MenuItem>

                          <MenuItem value="Technical Support">
                            Technical Support
                          </MenuItem>
                        </TextField>
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          select
                          fullWidth
                          required
                          label="Preferred Contact"
                          name="preferredContact"
                          value={values.preferredContact}
                          onChange={handleChange}
                        >
                          <MenuItem value="Email">
                            Email
                          </MenuItem>

                          <MenuItem value="Phone">
                            Phone
                          </MenuItem>
                        </TextField>
                      </Grid>

                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          multiline
                          rows={6}
                          required
                          label="Message"
                          name="message"
                          value={values.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.message &&
                            Boolean(errors.message)
                          }
                          helperText={
                            touched.message &&
                            errors.message
                          }
                        />
                      </Grid>

                      <Grid item xs={12}>
                        <Button
                          type="submit"
                          variant="contained"
                          fullWidth
                          className="send-btn"
                        >
                          Send Message
                        </Button>
                      </Grid>
                    </Grid>
                  </form>
                )}
              </Formik>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

export default ContactForm;