'use client';

import React from 'react';
import { Box, Container, Typography, Chip, useTheme, useMediaQuery } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SegmentIcon from '@mui/icons-material/Segment';

interface ExperienceRow {
  dates: string;
  where: string;
  position: string;
  dateBgColor: string;
  dateTextColor: string;
}

const experienceData: ExperienceRow[] = [
  {
    dates: 'Oct 2025 - Present',
    where: 'Ziax AI Pvt Ltd',
    position: 'UI/UX Designer & Frontend Developer | Product-Focused Engineer',
    dateBgColor: '#F1F3F5',
    dateTextColor: '#495057',
  },
  {
    dates: 'Dec 2024 - Aug 2025',
    where: 'Cybrain Software Solutions Pvt Ltd',
    position: 'Frontend Developer & Web Designer',
    dateBgColor: '#F8F0E5',
    dateTextColor: '#8C6D46',
  },
  {
    dates: 'Jul 2021 - Nov 2024',
    where: 'Cybrain Software Solutions Pvt Ltd',
    position: 'Graphic Designer & Web Designer',
    dateBgColor: '#F3E8FF',
    dateTextColor: '#7E22CE',
  },
  {
    dates: 'Nov 2020 - Jun 2021',
    where: 'Cybrain Software Solutions Pvt Ltd',
    position: 'Technical Sales Executive',
    dateBgColor: '#FEF3C7',
    dateTextColor: '#92400E',
  },
];

export default function ExperienceFlexGrid() {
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
              minWidth: '600px',
            }}
          >
            {/* Header: Dates */}
            <Box
              sx={{
                flex: '0 0 25%',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
              }}
            >
              <AccessTimeIcon sx={{ fontSize: 18, color: '#6B7280' }} />
              <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 600 }}>
                Dates
              </Typography>
            </Box>

            {/* Header: Where */}
            <Box
              sx={{
                flex: '0 0 35%',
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

            {/* Header: Position */}
            <Box
              sx={{
                flex: '0 0 40%',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                borderLeft: '1px solid #F3F4F6',
              }}
            >
              <SegmentIcon sx={{ fontSize: 18, color: '#6B7280' }} />
              <Typography variant="subtitle2" sx={{ color: '#6B7280', fontWeight: 600 }}>
                Position
              </Typography>
            </Box>
          </Box>
        )}

        {/* Data Flex Rows */}
        {experienceData.map((row, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              borderBottom: index === experienceData.length - 1 ? 'none' : '1px solid #E5E7EB',
              py: 1.8,
              minWidth: { sm: '600px' },
              gap: { xs: 1.5, sm: 0 },
              transition: 'background-color 0.2s',
              '&:hover': { bgcolor: '#F9FAFB' },
            }}
          >
            {/* Cell: Dates */}
            <Box
              sx={{
                flex: { sm: '0 0 25%' },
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

            {/* Cell: Where */}
            <Box
              sx={{
                flex: { sm: '0 0 35%' },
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

            {/* Cell: Position */}
            <Box
              sx={{
                flex: { sm: '0 0 40%' },
                width: { xs: '100%', sm: 'auto' },
                px: 2,
                borderLeft: { sm: '1px solid #F3F4F6' },
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Typography variant="body1" sx={{ color: '#1F2937', fontWeight: 600, fontSize: '0.95rem' }}>
                {row.position}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Container>
  );
}