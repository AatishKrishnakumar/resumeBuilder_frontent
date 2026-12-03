import { Box, Container, Grid, Typography } from "@mui/material";
import React from "react";
import { MdAttachEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";

const Footer = () => {
  return (
    <>
      <Box sx={{ padding: 6, backgroundColor: "brown", color: "white" }}>
        <Grid container spacing={{ sm: 2, md: 20, lg: 40 }}>
          <Grid size={{ sm: 12, md: 6 }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: "Solway,sans",
                fontSize: 27,
                fontWeight: 500,
                mb: 2,
              }}
            >
              Resume Builder
            </Typography>

            <Typography variant="body1" sx={{ fontFamily: "Solway,sans" }}>
              A Resume Builder is a web application that helps users create
              professional resumes quickly and efficiently using artificial
              intelligence. Traditional resume creation can be time-consuming
              and difficult, especially for freshers who may not know the
              correct format or keywords required for modern recruitment
              systems.
            </Typography>
          </Grid>

          <Grid size={{ sm: 12, md: 6 }} sx={{ width: "100%" }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: "Solway,sans",
                fontSize: 27,
                fontWeight: 500,
                mb: 2,
              }}
            >
              {" "}
              Contact Us
            </Typography>

            <Typography
              variant="body1"
              sx={{ fontFamily: "Solway,sans", mb: 2 }}
            >
              <MdAttachEmail /> resumebuilder@gmail.com
            </Typography>

            <Typography
              variant="body1"
              sx={{ fontFamily: "Solway,sans", mb: 2 }}
            >
              <FaPhoneAlt /> 9087654321
            </Typography>

            <Typography
              variant="body1"
              sx={{ fontFamily: "Solway,sans", mb: 3 }}
            >
              Connect With Us
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: "10px",
                marginBottom: "10px",
                marginTop: "10px",
                fontSize: 23,
              }}
            >
              <FaInstagram />
              <FaFacebookSquare />
              <FaWhatsapp />
            </Box>
          </Grid>
        </Grid>

        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            mt: 2.6,
            color: "white",
          }}
        >
          <Typography variant="body1" sx={{ fontFamily: "Solway,sans" }}>
            Designed & built with ❤️ using React
          </Typography>
        </Typography>
      </Box>
    </>
  );
};

export default Footer;