import "./Doctors.scss";

import { Container,Grid } from "@mui/material";

import SectionHeader from "../SectionHeader/SectionHeader";
import DoctorCard from "../DoctorCard/DoctorCard";

const Doctors = ({ doctorsData }) => {
  if (!doctorsData?.length) return null;

  return (
    <section
      className="doctors-section"
      id="doctors"
    >
      <Container maxWidth="lg">

        <SectionHeader
          title="Our Doctors"
          subtitle="Meet our experienced healthcare specialists."
        />

        <Grid
          container
          spacing={4}
        >
          {doctorsData.map((doctor) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={doctor.id}
            >
              <DoctorCard doctor={doctor} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </section>
  );
};

export default Doctors;