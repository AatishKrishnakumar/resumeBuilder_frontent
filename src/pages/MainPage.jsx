import { Container, Grid } from "@mui/material";
import React, { useState } from "react";
import Form from "../components/Form";
import Preview from "../components/Preview";

const MainPage = () => { 

  const [resumeData, setResumeData]=useState({
    fullName:'',
    location:'',
    jobRole:'',
    email:'',
    contactNumber:'',
    linkedinLink:'',
    githubLink:'',
    degree:'',
    university:'',
    year:0,
    skills:[],
    summary:''
  })

  return (
    <>
      <Grid sx={{ p: 7 }} container spacing={{ xs: 2, md: 4 }}>
        <Grid
          size={{ sm: 12, md: 6 }}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          <Form resumeData={resumeData} setResumeData={setResumeData} />
        </Grid>

        <Grid
          size={{ sm: 12, md: 6 }}
          sx={{ width:'100%' }}
        >
          <Preview resumeData={resumeData} />
        </Grid>
      </Grid>
    </>
  );
};

export default MainPage;