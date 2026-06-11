import "./Stats.scss";

import { Container,Grid,Paper,Typography } from "@mui/material";

const Stats = ({ statsData }) => {
  if (!statsData?.length) return null;

  return (
    <section className="stats-section">

      <Container maxWidth="lg">

        <Grid
          container
          spacing={4}
        >

          {statsData.map((stat) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={stat.id}
            >

              <Paper
                elevation={2}
                className="stat-card"
              >

                <Typography
                  variant="h3"
                  className="stat-value"
                >
                  {stat.value}
                </Typography>

                <Typography
                  variant="body1"
                  className="stat-label"
                >
                  {stat.label}
                </Typography>

              </Paper>

            </Grid>
          ))}

        </Grid>

      </Container>

    </section>
  );
};

export default Stats;