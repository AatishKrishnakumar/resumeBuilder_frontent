import {
  AppBar,
  Box,
  Toolbar,
  Button,
  Tooltip,
  IconButton,
  Typography,
} from "@mui/material";
import { MdOutlineDocumentScanner } from "react-icons/md";
import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Box>
      <AppBar sx={{ backgroundColor: "brown" }} position="static">
        <Toolbar>
          <IconButton
            component={Link}
            to="/"
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MdOutlineDocumentScanner />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontFamily: "Solway, serif",
              textDecoration: "none",
              color: "white",
            }}
          >
            ResumeBuilder
          </Typography>

            <Button component={Link} to={'./downloads'} sx={{color:"white"}}>
              All Downloads
            </Button>

            <Button component={Link} to={'/resumes'} sx={{color:"white"}}>
              All Resumes
            </Button>

          <Tooltip
            slotProps={{
              tooltip: {
                sx: {
                  lineHeight: 1.4,
                  backgroundColor: "rgba(168, 73, 49, 0.45)",
                  backdropFilter: "blur(20px)",
                },
              },
            }}
            title="A ResumeBuilder suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly. The main goal of the Resume Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can select templates, edit content, preview their resume, and download it in formats such as PDF."
            placement="bottom-start"
          >
            <Button color="white">ABOUT US</Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;