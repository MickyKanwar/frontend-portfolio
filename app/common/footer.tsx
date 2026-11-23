'use client';

import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      sx={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E5E7EB',
        py: { xs: 4, md: 4 },
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: 0.5,
          }}
        >
          {/* Copyright & Website */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Typography
              sx={{
                fontSize: { xs: '13px', sm: '16px' },
                fontWeight: 500,
                color: '#6B7280',
              }}
            >
              © {currentYear} Mukul Kanwar •
            </Typography>
            {/* <Link
              href="https://mukulkanwar.me"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontSize: { xs: '13px', sm: '14px' },
                fontWeight: 500,
                color: '#3B82F6',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: '#2563EB',
                },
              }}
            >
              mukulkanwar.me
            </Link> */}
          </Box>

        </Box>
      </Container>
    </Box>
  );
}
