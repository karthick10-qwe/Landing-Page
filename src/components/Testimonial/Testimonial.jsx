import "./Testimonial.scss";

import { Container,Grid } from "@mui/material";

import SectionHeader from "../SectionHeader/SectionHeader";
import TestimonialCard from "../TestimonialCard/TestimonialCard";

const Testimonial = ({
  testimonialData,
}) => {

  if (!testimonialData?.length) {
    return null;
  }

  return (
    <section
      className="testimonial-section"
      id="testimonials"
    >

      <Container maxWidth="lg">

        <SectionHeader
          title="Testimonials"
          subtitle="What our patients say about AI Healthcare."
        />

        <Grid
          container
          spacing={4}
        >

          {testimonialData.map(
            (testimonial) => (
              <Grid
                item
                xs={12}
                md={4}
                key={testimonial.id}
              >

                <TestimonialCard
                  testimonial={testimonial}
                />

              </Grid>
            )
          )}

        </Grid>

      </Container>

    </section>
  );
};

export default Testimonial;