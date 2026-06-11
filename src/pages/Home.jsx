import { useEffect, useState } from "react";

import api from "../api/axios";

import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Stats from "../components/Stats/Stats";
import Services from "../components/Services/Services";
import Doctors from "../components/Doctors/Doctors";
import Testimonial from "../components/Testimonial/Testimonial";
import FAQ from "../components/FAQ/FAQ";
import ContactForm from "../components/ContactForm/ContactForm";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

import Loader from "../components/Loader/Loader";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");

  const fetchData = async () => {
    try {
      setLoading(true);

      const response =
        await api.get(
          "/landing-content"
        );

      setData(response.data);
    } catch (error) {
      setError(
        "Failed to load healthcare content."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
      />
    );
  }

  const headerData = data.find(
    (item) =>
      item.type === "header"
  );

  const heroData = data.find(
    (item) =>
      item.type === "hero"
  );

  const aboutData = data.find(
    (item) =>
      item.type === "about"
  );

  const statsData = data.filter(
    (item) =>
      item.type === "stat"
  );

  const servicesData =
    data.filter(
      (item) =>
        item.type ===
        "service"
    );

  const doctorsData =
    data.filter(
      (item) =>
        item.type ===
        "doctor"
    );

  const testimonialData =
    data.filter(
      (item) =>
        item.type ===
        "testimonial"
    );

  const faqData = data.filter(
    (item) =>
      item.type === "faq"
  );

  const footerData = data.find(
    (item) =>
      item.type === "footer"
  );

  return (
    <>
      <Header
        headerData={headerData}
      />

      <Hero
        heroData={heroData}
      />

      <About
        aboutData={aboutData}
      />

      <Stats
        statsData={statsData}
      />

      <Services
        servicesData={
          servicesData
        }
      />

      <Doctors
        doctorsData={
          doctorsData
        }
      />

      <Testimonial
        testimonialData={
          testimonialData
        }
      />

      <FAQ
        faqData={faqData}
      />

      <ContactForm
        footerData={
          footerData
        }
      />

      <Newsletter />

      <Footer
        footerData={
          footerData
        }
      />
    </>
  );
};

export default Home;