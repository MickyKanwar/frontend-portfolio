'use client';

import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    IconButton,
    Button,
} from '@mui/material';
import ContactPageOutlinedIcon from '@mui/icons-material/ContactPageOutlined';
import FilterListIcon from '@mui/icons-material/FilterList';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import SearchIcon from '@mui/icons-material/Search';
import EmailIcon from '@mui/icons-material/Email';
import PeopleIcon from '@mui/icons-material/People';
import PhoneIcon from '@mui/icons-material/Phone';
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { GiGuitarHead } from 'react-icons/gi';

interface CardItem {
    id: string;
    title: string;
    content: string;
    icon: React.ReactNode;
    isLink?: boolean;
}

const contactCards: CardItem[] = [
    {
        id: 'email',
        title: 'Email',
        content: 'kanwar.mukul566@gmail.com',
        icon: <EmailIcon sx={{ color: '#D97706', fontSize: 22 }} />,
        isLink: true,
    },
    {
        id: 'linkedin',
        title: 'LinkedIn',
        content: 'https://www.linkedin.com/in/mukul-kanwar/',
        icon: <PeopleIcon sx={{ color: '#D97706', fontSize: 22 }} />,
        isLink: true,
    },
    {
        id: 'phone',
        title: 'Phone',
        content: '+91-7018505265',
        icon: <PhoneIcon sx={{ color: '#D97706', fontSize: 22 }} />,
        isLink: false,
    },
];

const interestCards: CardItem[] = [
    {
        id: 'Cricket',
        title: 'Cricket',
        content: 'Passionate about playing and watching cricket.',
        icon: <SportsBasketballIcon sx={{ color: '#D97706', fontSize: 22 }} />,
    },
    {
        id: 'quizzing',
        title: 'Quizzing',
        content: 'Big on trivia & quizzing',
        icon: <HelpOutlineOutlinedIcon sx={{ color: '#D97706', fontSize: 22 }} />,
    },
    {
        id: 'cooking',
        title: 'Cooking',
        content: 'Great cook & top-tier foodie.',
        icon: <RestaurantIcon sx={{ color: '#D97706', fontSize: 22 }} />,
    },
    {
        id: 'Singing',
        title: 'Singing & Playing Guitar',
        content: 'Passionate musician crafting melodies and strumming strings—music is my creative outlet.',
        icon: <GiGuitarHead style={{ color: '#D97706', fontSize: 22 }} />,
    },
];

export default function GetInTouchSection() {
    const [activeTab, setActiveTab] = useState<'contact' | 'interests'>('contact');

    const currentCards = activeTab === 'contact' ? contactCards : interestCards;

    return (
        <Box id="contact">
            <Container maxWidth="lg" sx={{ py: 6 }}>
                {/* Title */}
                <Typography
                    variant="h4"
                    component="h2"
                    sx={{
                        fontWeight: 800,
                        color: '#1E293B',
                        fontSize: { xs: '1.75rem', md: '2.25rem' },
                        mb: 3,
                    }}
                >
                    Let’s get in touch
                </Typography>

                {/* Control Bar: Tabs & Action Icons */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 3,
                        flexWrap: 'wrap',
                        gap: 2,
                    }}
                >
                    {/* Toggle Pills */}
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                            onClick={() => setActiveTab('contact')}
                            startIcon={<ContactPageOutlinedIcon sx={{ fontSize: 18 }} />}
                            disableRipple
                            sx={{
                                textTransform: 'none',
                                borderRadius: '20px',
                                px: 2.5,
                                py: 0.8,
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                color: activeTab === 'contact' ? '#1E293B' : '#64748B',
                                bgcolor: activeTab === 'contact' ? '#F1F5F9' : 'transparent',
                                '&:hover': {
                                    bgcolor: activeTab === 'contact' ? '#E2E8F0' : 'rgba(241, 245, 249, 0.5)',
                                },
                            }}
                        >
                            Contact
                        </Button>

                        <Button
                            onClick={() => setActiveTab('interests')}
                            startIcon={<ContactPageOutlinedIcon sx={{ fontSize: 18 }} />}
                            disableRipple
                            sx={{
                                textTransform: 'none',
                                borderRadius: '20px',
                                px: 2.5,
                                py: 0.8,
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                color: activeTab === 'interests' ? '#1E293B' : '#64748B',
                                bgcolor: activeTab === 'interests' ? '#F1F5F9' : 'transparent',
                                '&:hover': {
                                    bgcolor: activeTab === 'interests' ? '#E2E8F0' : 'rgba(241, 245, 249, 0.5)',
                                },
                            }}
                        >
                            Interests
                        </Button>
                    </Box>
                    
                </Box>

                {/* Dynamic 3-Card Row */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5 }}>
                    {currentCards.map((card) => (
                        <Box
                            key={card.id}
                            sx={{
                                flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 20px)', md: '1 1 calc(33.333% - 17px)' },
                                maxWidth: { xs: '100%', sm: 'calc(50% - 10px)', md: 'calc(33.333% - 12px)' },
                                bgcolor: '#FFFFFF',
                                borderRadius: '16px',
                                p: 3,
                                border: '1px solid #E2E8F0',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
                                minHeight: '110px',
                            }}
                        >
                            {/* Header: Icon + Label */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                                {card.icon}
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        color: '#1E293B',
                                    }}
                                >
                                    {card.title}
                                </Typography>
                            </Box>

                            {/* Subtitle / Value */}
                            <Typography
                                variant="body2"
                                sx={{
                                    color: '#475569',
                                    fontSize: '0.875rem',
                                    wordBreak: 'break-all',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'pre-wrap',
                                }}
                            >
                                {card.content}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}