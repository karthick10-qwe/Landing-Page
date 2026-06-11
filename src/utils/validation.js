import * as Yup from "yup";

export const contactValidationSchema =
  Yup.object({

    fullName: Yup.string()
      .required("Full Name is required"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    phone: Yup.string()
      .matches(
        /^[0-9]{10}$/,
        "Enter valid phone number"
      )
      .required("Phone Number is required"),

    subject: Yup.string()
      .required("Subject is required"),

    department: Yup.string()
      .required("Department is required"),

    preferredContact: Yup.string()
      .required(
        "Preferred contact method is required"
      ),

    message: Yup.string()
      .required("Message is required"),
  });

export const newsletterValidationSchema =
  Yup.object({

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),
  });