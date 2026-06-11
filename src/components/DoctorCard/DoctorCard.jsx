import "./DoctorCard.scss";

import { Avatar,Card,CardContent,Chip,Typography,Box } from "@mui/material";

const DoctorCard = ({ doctor }) => {
  return (
    <Card className="doctor-card">

      <CardContent>

        <Box className="doctor-image">

          <Avatar
            src={doctor.image}
            alt={doctor.name}
            className="doctor-avatar"
          />

        </Box>

        <Typography
          variant="h6"
          className="doctor-name"
        >
          {doctor.name}
        </Typography>

        <Typography
          variant="body1"
          className="doctor-specialization"
        >
          {doctor.specialization}
        </Typography>

        <Typography
          variant="body2"
          className="doctor-experience"
        >
          {doctor.experience}
        </Typography>

        <Box mt={2}>
          <Chip
            label={doctor.availability}
            color={
              doctor.availability === "Available"
                ? "success"
                : "warning"
            }
          />
        </Box>

      </CardContent>

    </Card>
  );
};

export default DoctorCard;