import "./Services.scss";

import { Container,Grid } from "@mui/material";

import SectionHeader from "../SectionHeader/SectionHeader";
import ServiceCard from "../ServiceCard/ServiceCard";

const Services = ({ servicesData }) => {
  if (!servicesData?.length) return null;

  return (
    <section
      className="services-section"
      id="services"
    >

      <Container maxWidth="lg">

        <SectionHeader
          title="Our Services"
          subtitle="Comprehensive healthcare solutions powered by AI."
        />

        <Grid
          container
          spacing={4}
        >

          {servicesData.map((service) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={service.id}
            >

              <ServiceCard
                service={service}
              />

            </Grid>
          ))}

        </Grid>

      </Container>

    </section>
  );
};

export default Services;