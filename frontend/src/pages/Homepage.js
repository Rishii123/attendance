import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Button } from '@mui/material';
import styled from 'styled-components';
import Students from "../assets/students.svg";
import { LightPurpleButton } from '../components/buttonStyles';

const Homepage = () => {
    return (
        <StyledWrapper >
            <Grid container spacing={0} alignItems="center" >
                {/* Left Side Image */}
                <Grid item xs={12} md={6}>
                    <StyledImage src={Students} alt="students" />
                </Grid>

                {/* Right Side Content */}
                <Grid item xs={12} md={6}>
                    <StyledCard>
                        <StyledTitle>
                            Welcome to
                            <br />
                            Attendance Management System
                        </StyledTitle>

                        <StyledText>
                           Streamline attendance – a smart, easy, 
                           and accurate system for students and faculty. 
                           Track, manage, and analyze attendance effortlessly, all in one place.
                        </StyledText>

                        <StyledBox>
                            <StyledLink to="/choose">
                                <LightPurpleButton variant="contained" fullWidth>
                                    Get Started
                                </LightPurpleButton>
                            </StyledLink>

                            {/* <StyledLink to="/chooseasguest">
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    sx={{
                                        mt: 2,
                                        mb: 3,
                                        color: "#7f56da",
                                        borderColor: "#7f56da",
                                        "&:hover": { backgroundColor: "rgba(127, 86, 218, 0.1)" }
                                    }}
                                >
                                    Login as Guest
                                </Button>
                            </StyledLink> */}

                            {/* <StyledText small>
                                Don't have an account?{" "}
                                <Link to="/Adminregister" style={{ color: "#6a1b9a", fontWeight: "600" }}>
                                    Sign up
                                </Link>
                            </StyledText> */}
                        </StyledBox>
                    </StyledCard>
                </Grid>
            </Grid>
        </StyledWrapper>
    );
};

export default Homepage;

/* 🌟 Stylish CSS below */
const StyledWrapper = styled(Container)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f3e7ff 0%, #e6f0ff 100%);
  padding: 40px 20px;
`;

const StyledImage = styled.img`
  width: 100%;
  max-width: 500px;
  display: block;
  margin: auto;
`;

const StyledCard = styled.div`
  background: #fff;
  padding: 40px 30px;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 20px;
`;

const StyledTitle = styled.h1`
  font-size: 2.5rem;
  color: #2d2d2d;
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 20px;
`;

const StyledText = styled.p`
  color: ${({ small }) => (small ? "#444" : "#555")};
  font-size: ${({ small }) => (small ? "0.95rem" : "1.1rem")};
  margin: ${({ small }) => (small ? "10px 0 0" : "20px 0 30px")};
  line-height: 1.6;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  width: 100%;
`;


