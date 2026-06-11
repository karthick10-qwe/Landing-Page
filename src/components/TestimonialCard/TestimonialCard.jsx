import "./TestimonialCard.scss";

import { Card,CardContent,Typography,Rating } from "@mui/material";

const TestimonialCard = ({
  testimonial,
}) => {
  return (
    <Card className="testimonial-card">

      <CardContent>

        <Typography
          variant="h6"
          className="testimonial-name"
        >
          {testimonial.name}
        </Typography>

        <Rating
          value={testimonial.rating}
          readOnly
          className="testimonial-rating"
        />

        <Typography
          variant="body1"
          className="testimonial-review"
        >
          "{testimonial.review}"
        </Typography>

      </CardContent>

    </Card>
  );
};

export default TestimonialCard;