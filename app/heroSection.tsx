'use client';

import React from 'react';
import { Box, Container, Typography, Button, Chip } from "@mui/material";
import Image from 'next/image';
import micky from '../public/micky.png';

function HeroSection() {
    return (
        <>
            {/* Hero Section */}
            <Box id="about"
                sx={{
                    background: `
                        linear-gradient(90deg, rgba(199, 199, 199, 0.3) 1px, transparent 1px),
                        linear-gradient(180deg, rgba(199, 199, 199, 0.3) 1px, transparent 1px),
                        linear-gradient(135deg, #faf3ff 0%, #fafbfc 100%)
                    `,
                    backgroundSize: '60px 60px, 60px 60px, 100% 100%',
                    backgroundPosition: '0 0, 0 0, 0 0',
                    py: { xs: 6, md: 8 },
                    paddingTop: '135px !important',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            alignItems: 'center',
                            gap: { xs: 4, md: 6 },
                        }}
                    >
                        {/* Left Content */}
                        <Box sx={{ minWidth: 0, width: '55%' }}>
                            {/* Badge */}
                            <Box sx={{ mb: 3 }}>
                                <Chip
                                    label="ASPIRING PRODUCT MANAGER | 5+ Years of Tech Program Experience"
                                    sx={{
                                        backgroundColor: 'rgba(168, 85, 247, 0.1)',
                                        color: '#a855f7',
                                        fontWeight: 600,
                                        fontSize: '12px',
                                        letterSpacing: '0.5px',
                                        py: 3,
                                        px: 2,
                                    }}
                                />
                            </Box>

                            {/* Main Headline */}
                            <Typography
                                sx={{
                                    fontSize: { xs: '36px', md: '56px', lg: '45px' },
                                    fontWeight: 800,
                                    lineHeight: 1.1,
                                    mb: 3,
                                    color: '#172033',
                                    letterSpacing: '-1px',
                                }}
                            >
                                Hey, I’m Mukul Kanwar{' '}
                                <Box
                                    component="span"
                                    sx={{
                                        background: 'linear-gradient(90deg, #a855f7 0%, #6366f1 50%, #06b6d4 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    - A Product Engineer,
                                </Box>
                                <br />
                                <Box
                                    component="span"
                                    sx={{
                                        background: 'linear-gradient(90deg, #06b6d4 0%, #14b8a6 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                >
                                    UI/UX Designer & A Frontend Developer
                                </Box>
                            </Typography>

                            {/* Description */}
                            <Typography
                                sx={{
                                    fontSize: { xs: '16px', md: '16px' },
                                    lineHeight: 1.6,
                                    color: '#53627a',
                                }}
                            >
                                Technical Product Practitioner transitioning from a high-impact Frontend & UI/UX engineering background to Associate
                                Product Management. Combines hands-on experience driving user experience and system architectures for 8+ diverse
                                live products—spanning SaaS, EdTech, OTT, and HealthTech—with intensive product training from Airtribe. Expert at
                                translating data diagnostics, user discovery workflows, and product metrics into clear, prioritized engineering lifecycles.
                                scale.
                            </Typography>

                            {/* Buttons */}
                            {/* <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    flexWrap: 'wrap',
                                }}
                            >
                                <Button
                                    variant="contained"
                                    sx={{
                                        px: 4,
                                        py: 1.8,
                                        borderRadius: '28px',
                                        backgroundColor: '#172033',
                                        color: '#ffffff',
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        textTransform: 'none',
                                        boxShadow: '0 8px 20px rgba(23, 32, 51, 0.15)',
                                        '&:hover': {
                                            backgroundColor: '#0e1525',
                                            boxShadow: '0 12px 28px rgba(23, 32, 51, 0.22)',
                                        },
                                        transition: 'all 0.3s ease',
                                    }}
                                    component="a"
                                    href="#about"
                                >
                                    About Me →
                                </Button>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        px: 4,
                                        py: 1.8,
                                        borderRadius: '28px',
                                        borderColor: '#e0e0e0',
                                        color: '#172033',
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        textTransform: 'none',
                                        backgroundColor: '#ffffff',
                                        '&:hover': {
                                            borderColor: '#172033',
                                            backgroundColor: '#f9f9f9',
                                        },
                                        transition: 'all 0.3s ease',
                                    }}
                                    component="a"
                                    href="#projects"
                                >
                                    My Work
                                </Button>
                            </Box> */}
                        </Box>

                        {/* Right Content - Profile Image and Badges */}
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'right',
                                alignItems: 'center',
                                position: 'relative',
                                width: '45%'
                            }}
                        >
                            {/* Profile Image Circle */}
                            <Box
                                sx={{
                                    position: 'relative',
                                    width: '70%',
                                    height: 'auto',
                                    overflow: 'hidden',
                                    background: 'transparent'
                                }}
                            >
                                {/* Profile Image */}
                                <Image
                                    src={micky}
                                    alt="Profile"
                                    style={{
                                        objectFit: 'cover',
                                        background: 'transparent',
                                    }}
                                />
                            </Box>

                            {/* Experience Badge */}
                            {/* <Box
                                sx={{
                                    position: 'absolute',
                                    top: 20,
                                    right: -20,
                                    backgroundColor: '#ffffff',
                                    borderRadius: '12px',
                                    padding: '12px 16px',
                                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                    <Box
                                        sx={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
                                        }}
                                    />
                                    <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#172033' }}>
                                        12+ Years
                                    </Typography>
                                </Box>
                                <Typography sx={{ fontSize: '12px', color: '#9ca3af' }}>
                                    Tech Program & Product<br />Experience
                                </Typography>
                            </Box> */}

                            {/* AI Systems Badge */}
                            {/* <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: 30,
                                    right: -60,
                                    backgroundColor: '#ffffff',
                                    borderRadius: '12px',
                                    padding: '12px 16px',
                                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                    <Box
                                        sx={{
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            background: '#14b8a6',
                                        }}
                                    />
                                    <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#172033' }}>
                                        14+ Builds
                                    </Typography>
                                </Box>
                                <Typography sx={{ fontSize: '12px', color: '#9ca3af' }}>
                                    AI Systems Shipped
                                </Typography>
                            </Box> */}
                        </Box>
                    </Box>
                </Container>
            </Box>
        </>
    );
}

export default HeroSection;
