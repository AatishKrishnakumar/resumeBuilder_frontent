import {
  Box,
  Container,
  Button,
  Grid,
  ImageList,
  ImageListItem,
  Typography,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

const Homeone = () => {
  return (
    <>
      <Box
        id="img"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 1, sm: 2 },
          margin: 0,
        }}
      >
        <Box
          sx={{
            backgroundColor: "rgba(151, 152, 143, 0.7)",
            color: "white",
            textAlign: "center",
            py: "20px",
            px: { xs: "3px", sm: "50px" },
            borderRadius: "10px",
            fontSize: "25px",
            width: { xs: "100%", sm: "100%", md: "auto" },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Solway, serif",
              fontSize: { xs: 26, sm: 30 },
            }}
            variant="h4"
          >
            Designed To Get Hired. Your <br /> Skills, Your Story, Your Next
            <br /> Job - All In One.
          </Typography>

          <Button
            component={Link}
            to="./generate"
            variant="contained"
            sx={{
              mt: { xs: 1, sm: 3 },
              fontFamily: "Solway, serif",
              backgroundColor: "rgba(192, 87, 16, 0.7) ",
            }}
          >
            Make Your Resume
          </Button>
        </Box>
      </Box>

      <Container>
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            paddingY: 6,
            fontSize: 33,
            fontWeight: 500,
            fontFamily: "Solway, serif",
          }}
        >
          What's Resume Builder
        </Typography>

        <Grid
          container
          spacing={5}
          sx={{
            paddingX: { sm: 7 },
            width: "100%",
            justifyContent: "space-between",
          }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                fontFamily: "Solway,serif",
                marginBottom: 2,
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              An Resume Builder is a web application that helps users create
              professional resumes quickly and efficiently using artificial
              intelligence. Traditional resume creation can be time-consuming
              and difficult, especially for freshers who may not know the
              correct format or keywords required for modern recruitment
              systems.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Solway,serif",
                marginBottom: 2,
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              The system can suggest job-specific keywords, professional
              summaries, and skill recommendations to make the resume more
              effective and ATS (Applicant Tracking System) friendly.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Solway,serif",
                marginBottom: 2,
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              The main goal of the Resume Builder is to simplify the resume
              creation process and help job seekers build professional,
              well-structured resumes in a few minutes. Users can edit content,
              preview their resume, and download it in formats such as PDF.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Solway,serif",
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              This type of system is especially useful for students & fresh
              graduates, who want to create high-quality resumes that increase
              their chances of getting shortlisted for job interviews.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component={"img"}
              src="https://ai-r-builder-dec25.vercel.app/resume.png"
              alt="Resume Organise"
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: 4,
              }}
            />
          </Grid>
        </Grid>
      </Container>

      <Container sx={{ mb: { sm: 2, md: 5 } }}>
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            paddingY: 6,
            fontSize: 33,
            fontWeight: 500,
            fontFamily: "Solway, serif",
          }}
        >
          Testimony
        </Typography>

        <Grid
          container
          spacing={{ sm: 5, md: 7 }}
          sx={{
            paddingX: { sm: 7 },
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                fontFamily: "Solway,serif",
                marginBottom: 1,
                fontWeight: 500,
              }}
              variant="h6"
            >
              Trusted by professionals worldwide.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Solway,serif",
                marginBottom: 2,
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              At LiveCareer, we don't just help you create résumés — we help you
              land the job. Whether you're a seasoned professional or just
              starting out, our tools are designed to get results.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Solway,serif",
                marginBottom: 2,
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              In fact, users who used LiveCareer reported getting hired an
              average of 48 days faster.
            </Typography>

            <Typography
              sx={{
                fontFamily: "Solway,serif",
                lineHeight: 1.5,
                color: "#212529",
              }}
              variant="body1"
            >
              Join thousands of job-seekers who’ve fast-tracked their careers
              with a résumé that truly stands out
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ImageList sx={{ width: "100%", height: "auto" }} gap={5} cols={4}>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://tse3.mm.bing.net/th/id/OIP.2i5UaEHaQM3PYAYXQyM1AAAAAA?pid=Api&P=0&h=180"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://writestylesonline.com/wp-content/uploads/2018/11/Three-Statistics-That-Will-Make-You-Rethink-Your-Professional-Profile-Picture-1024x1024.jpg"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://i.pinimg.com/originals/07/33/ba/0733ba760b29378474dea0fdbcb97107.png"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://tse3.mm.bing.net/th/id/OIP.wPWx97qT9JbAIeh4t6TDVQHaHa?pid=Api&P=0&h=180"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://img.freepik.com/premium-photo/design-professional-profile-picture-with-sharp-focus-natural-lighting-clean-neutral-background_880763-20280.jpg?w=1060"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
              <ImageListItem sx={{ borderRadius: 5, overflow: "hidden" }}>
                <img
                  src="https://tse2.mm.bing.net/th/id/OIP.4oYqJqInuQd2TAlPPdggLgHaHa?pid=Api&P=0&h=180"
                  alt="TESTIMONY"
                  loading="lazy"
                />
              </ImageListItem>
            </ImageList>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Homeone;