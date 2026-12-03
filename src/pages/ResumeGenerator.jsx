import React from "react";
import { Box, Typography, Card, Button, Grid, Container } from "@mui/material";
import { IoDocumentTextSharp } from "react-icons/io5";
import { BsFiletypePdf } from "react-icons/bs";
import { Link } from "react-router-dom";

const ResumeGenerator = () => {
  return (
    <Container sx={{ textAlign: "center", mb: 10 }}>
      <Typography
        variant="h4"
        sx={{
          margin: 5,
          textAlign: "center",
          fontWeight: 500,
          fontFamily: "Solway,sans",
          fontSize: { xs: 28, sm: 31, md: 40 },
        }}
      >
        Create an ATS Friendly Resume in Minutes with AI
      </Typography>

      <Grid
        container
        spacing={{ xs: 6, md: 0 }}
        sx={{
          width: "100%",
        }}
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            sx={{
              width: { xs: "100%", md: 350 },
              height: 280,
              boxShadow: "0px 7px 18px rgba(0, 0, 0, 0.3)",
              borderRadius: 3,
              mx: { xs: 0, sm: "auto" },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxSizing: "border-box",
              px: 4.5,
            }}
          >
            <IoDocumentTextSharp style={{ fontSize: "35px", color: "blue" }} />

            <Typography
              variant="h5"
              sx={{ marginTop: 2, fontFamily: "Solway,sans", fontWeight: 500 }}
            >
              Add Your Details
            </Typography>

            <Typography
              variant="body1"
              sx={{ marginTop: 1, fontFamily: "Solway,sans" }}
            >
              Our AI will generate Skills & Summary
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ marginTop: 2, fontFamily: "Solway,sans", fontWeight: 500 }}
            >
              Step 1
            </Typography>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            sx={{
              width: { xs: "100%", md: 350 },
              height: 280,
              boxShadow: "0px 7px 18px rgba(0, 0, 0, 0.3)",
              borderRadius: 3,
              mx: { xs: 0, sm: "auto" },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxSizing: "border-box",
              px: 4.5,
            }}
          >
            <BsFiletypePdf style={{ fontSize: "35px", color: "red" }} />

            <Typography
              variant="h5"
              sx={{ marginTop: 2, fontFamily: "Solway,sans", fontWeight: 500 }}
            >
              Download your Resume
            </Typography>

            <Typography
              variant="body1"
              sx={{ marginTop: 1, fontFamily: "Solway,sans" }}
            >
              Download PDF and start applying
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ marginTop: 2, fontFamily: "Solway,sans", fontWeight: 500 }}
            >
              Step 2
            </Typography>
          </Card>
        </Grid>
      </Grid>

      <Button
        component={Link}
        to="/form"
        sx={{
          backgroundColor: "rgb(172, 0, 0)",
          color: "white",
          fontFamily: "Solway,sans",
          padding: "7px 13px",
          fontSize: 15,
          fontWeight: 400,
          textDecoration: "none",
          borderRadius: "8px",
          marginTop: { xs: 5, sm: 10 },
        }}
      >
        LET'S START
      </Button>
    </Container>
  );
};

export default ResumeGenerator;