'use client';

import React from 'react';
import { Box, Container, Typography, Chip, useTheme, useMediaQuery } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SchoolIcon from '@mui/icons-material/School';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';

interface EducationRow {
    dates: string;
    where: string;
    degreeBoard: string;
    gpa: string;
    dateBgColor: string;
    dateTextColor: string;
}

const educationData: EducationRow[] = [
    {
        dates: 'Jan 2025 - Present',
        where: 'Chandigarh University',
        degreeBoard: 'MBA in AI/ML & Data Science',
        gpa: '9.31/10',
        dateBgColor: '#FDF2E9',
        dateTextColor: '#9C4221',
    },
    {
        dates: 'Jan 2026 - July 2026',
        where: 'Airtribe',
        degreeBoard: 'Product Management & Product Design',
        gpa: '',
        dateBgColor: '#FDF2E9',
        dateTextColor: '#8C6D4',
    },
    {
        dates: 'Aug 2015 - Jun 2019',
        where: 'LR Institutre of Engineering & Technology, Jabli Qyar, Solan (H.P.)',
        degreeBoard: 'B.Tech in Computer Sciemnce & Engineering',
        gpa: '8.3/10',
        dateBgColor: '#FDF2E9',
        dateTextColor: '#7E22CE',
    },
    {
        dates: 'Mar 2014 - Apr 2015',
        where: 'RajMata Shanti Devi Govt. Sen. Sec. School, Nirmand, Kullu (H.P.)',
        degreeBoard: 'Secondary Education - Class 12th (Non- Medical) Affiliated by HPBOSE',
        gpa: '',
        dateBgColor: '#FDF2E9',
        dateTextColor: '#495057',
    },
];

export default function EducationFlexGrid() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            {/* Outer Flex Container */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    borderTop: '1px solid #E5E7EB',
                    borderBottom: '1px solid #E5E7EB',
                    overflowX: 'auto',
                }}
            >
                {/* Header Flex Row */}
                {!isMobile && (
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            borderBottom: '1px solid #E5E7EB',
                            py: 1.5,
                            minWidth: '650px',
                        }}
                    >
                        {/* Column 1: Dates */}
                        <Box sx={{ flex: '0 0 20%', display: 'flex', alignItems: 'center', gap: 1, px: 2 }}>
                            <AccessTimeIcon sx={{ fontSize: 18, color: '#6B7280' }} />
                            <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 600 }}>
                                Dates
                            </Typography>
                        </Box>

                        {/* Column 2: Where */}
                        <Box
                            sx={{
                                flex: '0 0 32%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 2,
                                borderLeft: '1px solid #F3F4F6',
                            }}
                        >
                            <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 700, fontSize: '0.85rem' }}>
                                Aa
                            </Typography>
                            <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 600 }}>
                                Where
                            </Typography>
                        </Box>

                        {/* Column 3: Degree/Board */}
                        <Box
                            sx={{
                                flex: '0 0 33%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 2,
                                borderLeft: '1px solid #F3F4F6',
                            }}
                        >
                            <SchoolIcon sx={{ fontSize: 18, color: '#6B7280' }} />
                            <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 600 }}>
                                Degree/Board
                            </Typography>
                        </Box>

                        {/* Column 4: GPA */}
                        <Box
                            sx={{
                                flex: '0 0 15%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 2,
                                borderLeft: '1px solid #F3F4F6',
                            }}
                        >
                            <TrackChangesIcon sx={{ fontSize: 18, color: '#6B7280' }} />
                            <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 600 }}>
                                GPA
                            </Typography>
                        </Box>
                    </Box>
                )}

                {/* Data Flex Rows */}
                {educationData.map((row, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            borderBottom: index === educationData.length - 1 ? 'none' : '1px solid #E5E7EB',
                            py: 1.8,
                            minWidth: { sm: '650px' },
                            gap: { xs: 1.5, sm: 0 },
                            transition: 'background-color 0.2s',
                            '&:hover': { bgcolor: '#F9FAFB' },
                        }}
                    >
                        {/* Cell 1: Dates */}
                        <Box
                            sx={{
                                flex: { sm: '0 0 20%' },
                                width: { xs: '100%', sm: 'auto' },
                                px: 2,
                                display: 'flex',
                                alignItems: 'center',
                            }}
                        >
                            <Chip
                                label={row.dates}
                                size="small"
                                sx={{
                                    bgcolor: row.dateBgColor,
                                    color: row.dateTextColor,
                                    borderRadius: '6px',
                                    fontWeight: 500,
                                    fontSize: '0.85rem',
                                    height: '28px',
                                    '& .MuiChip-label': { px: 1.2 },
                                }}
                            />
                        </Box>

                        {/* Cell 2: Where */}
                        <Box
                            sx={{
                                flex: { sm: '0 0 32%' },
                                width: { xs: '100%', sm: 'auto' },
                                px: 2,
                                borderLeft: { sm: '1px solid #F3F4F6' },
                                display: 'flex',
                                alignItems: 'center',
                            }}
                        >
                            <Typography variant="body1" sx={{ color: '#1F2937', fontWeight: 600, fontSize: '0.95rem' }}>
                                {row.where}
                            </Typography>
                        </Box>

                        {/* Cell 3: Degree/Board */}
                        <Box
                            sx={{
                                flex: { sm: '0 0 33%' },
                                width: { xs: '100%', sm: 'auto' },
                                px: 2,
                                borderLeft: { sm: '1px solid #F3F4F6' },
                                display: 'flex',
                                alignItems: 'center',
                            }}
                        >
                            <Typography variant="body1" sx={{ color: '#374151', fontSize: '0.95rem' }}>
                                {row.degreeBoard}
                            </Typography>
                        </Box>

                        {/* Cell 4: GPA */}
                        <Box
                            sx={{
                                flex: { sm: '0 0 15%' },
                                width: { xs: '100%', sm: 'auto' },
                                px: 2,
                                borderLeft: { sm: '1px solid #F3F4F6' },
                                display: 'flex',
                                alignItems: 'center',
                            }}
                        >
                            <Typography variant="body1" sx={{ color: '#374151', fontSize: '0.95rem' }}>
                                {row.gpa}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Box>
        </Container>
    );
}