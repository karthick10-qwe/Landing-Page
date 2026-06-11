import "./FAQ.scss";

import { Container,Accordion,AccordionSummary,AccordionDetails,Typography } from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import SectionHeader from "../SectionHeader/SectionHeader";

const FAQ = ({ faqData }) => {

  if (!faqData?.length) {
    return null;
  }

  return (
    <section
      className="faq-section"
      id="faq"
    >

      <Container maxWidth="md">

        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Find answers to common healthcare questions."
        />

        {faqData.map((faq) => (
          <Accordion
            key={faq.id}
            className="faq-item"
          >

            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
            >

              <Typography>
                {faq.question}
              </Typography>

            </AccordionSummary>

            <AccordionDetails>

              <Typography>
                {faq.answer}
              </Typography>

            </AccordionDetails>

          </Accordion>
        ))}

      </Container>

    </section>
  );
};

export default FAQ;