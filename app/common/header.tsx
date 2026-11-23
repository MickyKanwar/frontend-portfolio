import React from 'react';
import { Box, Container } from "@mui/material";
import Navbar from './navbar';

function Header() {
  return (
    <>
      <Box>
        <Box sx={{ position: 'fixed', left: '0', top: '0',right: '0', width: '100%', zIndex: '11111', background: '#fff' }}>
          <Container>
            <Box sx={{ position: 'relative', zIndex: '11111', width: '1200px', margin: '0 auto' }}>
              <Navbar />
            </Box>
          </Container>
        </Box>
      </Box>
    </>
  )
}

export default Header
