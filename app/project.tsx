'use client';

import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Chip,
    Button,
    Link,
    Dialog,
    DialogContent,
    IconButton,
    Tabs,
    Tab,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import LaunchIcon from '@mui/icons-material/Launch';
import CloseIcon from '@mui/icons-material/Close';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import WebOutlinedIcon from '@mui/icons-material/WebOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';

interface DetailedLink {
    label: string;
    url: string;
}

interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    videoUrl?: string;
    caseStudyUrl?: string;
    modalLinks?: DetailedLink[];
}

// ─── Product Case Studies ──────────────────────────────────────────────────────
const caseStudiesData: Project[] = [
    {
        id: 'suno-ai',
        title: 'Suno AI',
        description:
            'AI-generated music project exploring prompt-driven composition and sound design, blending creative experimentation with generative audio models.',
        tags: ['Case Study', 'Product Strategy', 'AI Systems', 'Generative Audio', 'AI Music', 'Creative AI'],
        caseStudyUrl: 'https://space-mycohort-web.sgp1.digitaloceanspaces.com/2026/05/10/AFPSAWBMD9GY7UYK.pdf',
        modalLinks: [
            { label: 'Summary Presentation', url: 'https://space-mycohort-web.sgp1.digitaloceanspaces.com/2026/05/10/AFPSAWBMD9GY7UYK.pdf' },
        ],
    },
    {
        id: 'ai-learning',
        title: 'AI Powered Personalised Learning Recommendation System',
        description:
            'A comprehensive product case study designing an AI-driven learning recommendation engine. Features include RAG-powered conversational agents and skill-based matching to boost user engagement and course completion.',
        tags: ['Case Study', 'Product Strategy', 'AI Systems', 'RAG Powered Agent'],
        videoUrl: 'https://www.loom.com/embed/4c11098c12e34bbfbafd91672e719d7b',
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Summary Presentation', url: 'https://assets.api.gamma.app/export/pdf/x3rm69rxbd5nlsv/7206132acfe92f662144e16891b60349/Personalized-Learning-Recommendation-System.pdf' },
        ],
    },
    {
        id: 'ola-share',
        title: 'Ola Share Adoption Case Study',
        description:
            'A deep-dive product case study analyzing the adoption rates and strategic positioning of Ola Share versus private rides, using first-principles thinking to unpack user adoption barriers.',
        tags: ['Product Strategy', 'Case Study'],
        videoUrl: 'https://www.loom.com/embed/922228062bde4d6c94e66f74ba002729',
        caseStudyUrl: '#',
    },
    {
        id: 'zepto-research',
        title: 'Zepto: Product Discovery & Research',
        description:
            "Comprehensive market and user research case study evaluating Zepto's product discovery framework and user experience, including an assessment of Zepto's opportunity in the mobile pet grooming market.",
        tags: ['User Research', 'Market Analysis'],
        videoUrl: 'https://www.loom.com/embed/d5aa440420194802835ba3e4bae64970',
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Summary Presentation', url: '/Pet-Salon-on-Wheels.pdf' },
        ],
    },
    {
        id: 'yt-premium',
        title: 'YouTube Premium Growth Strategy',
        description:
            "Strategic case study focused on acquisition and retention loops for YouTube Premium's subscriber base.",
        tags: ['Growth PM', 'Retention'],
        videoUrl: 'https://www.loom.com/embed/88b9fcfa1ed54077ba639c564d9fd8cb',
        caseStudyUrl: 'https://youtube-premium-growth-s-dfy30ki.gamma.site/',
        modalLinks: [
            { label: 'Summary Presentation', url: 'https://youtube-premium-growth-s-dfy30ki.gamma.site/' },
            { label: 'Detailed Case Study', url: 'https://caring-sole-ce8.notion.site/YouTube-Premium-Growth-2feb66782b338081b52dc85ea5f764f9' },
        ],
    },
    {
        id: 'meal-planning',
        title: 'Weekly Meal Planning App',
        description:
            'A visually engaging, vibe-coded application prototype designed to streamline and gamify weekly meal planning.',
        tags: ['Prototyping', 'UI/UX', 'Vibe Coding'],
        videoUrl: 'https://www.loom.com/embed/0d0fdbfee7504b9bbe4e46347e4ad6ae',
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Case Study', url: 'https://gamma.app/docs/MealPlan-Pro-5thnqojk84kpaaf' },
            { label: 'Prototyping', url: 'https://www.figma.com/make/s2ypDBAQ9JgzPgQXrlE2iL/Meal-Planning-App-Prototype?t=rxaej6ymm2mOlxJB-1' },
        ],
    },
    {
        id: 'gamification-retention',
        title: 'User Retention Through Gamification & Community',
        description:
            'A case study exploring how gamification mechanics and community engagement features can be used to improve user retention.',
        tags: ['Case Study', 'Product Strategy', 'Gamification', 'Retention'],
        videoUrl: 'https://www.loom.com/embed/05460b4d8a484a03bd6030684c0f6861',
        caseStudyUrl: '#',
        modalLinks: [{ label: 'Detailed Case Study', url: 'https://gamma.app/docs/VitaFit-Reviving-Engagement-Through-Community-Gamification-bjss6mcyra1vz5p' }],
    },
    {
        id: 'zomato-engagement',
        title: 'Zomato: Engagement & Retention Strategy',
        description:
            "A product case study on strategies to improve engagement and retention for Zomato's user base.",
        tags: ['Case Study', 'Product Strategy', 'Retention'],
        videoUrl: 'https://www.loom.com/embed/3d714b4940374d748aa0c774cee552db',
        caseStudyUrl: '#',
        modalLinks: [{ label: 'Case Study', url: 'https://gamma.app/docs/Optimizing-Zomatos-Food-Delivery-Journey-g1gbvw8jsdfafny' }],
    },
    {
        id: 'ipod-zune',
        title: 'iPod vs. Zune: A Product-Market Fit Autopsy',
        description:
            'A comparative case study examining why the iPod achieved lasting product-market fit while the Zune failed to gain traction.',
        tags: ['Case Study', 'Product Strategy', 'Market Analysis'],
        videoUrl: 'https://www.loom.com/embed/00d283607875406d8b67307cf08af679',
        caseStudyUrl: '#',
        modalLinks: [{ label: 'Case Study', url: 'https://gamma.app/docs/The-iPod-vs-Zune-Case-Study-0bn5nqsyqkz5bgz' }],
    },
];

// ─── UI/UX Projects ────────────────────────────────────────────────────────────
const uiuxProjectsData: Project[] = [
    {
        id: 'faima',
        title: 'FAIMA – Healthcare Information System Mobile App',
        description:
            'FAIMA is a patient-centric Healthcare Information System (HIS) mobile app designed for Saudi Arabia, streamlining OPD appointments, emergency care, hospital admissions, medical records, insurance, and billing through an intuitive, modern, and seamless mobile experience.',
        tags: [
            'UI/UX Design',
            'Mobile App Design',
            'Healthcare UX',
            'Figma',
            'User Journey Mapping',
            'Wireframing',
            'Prototyping',
            'Design System',
            'AI-Assisted Design'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/gWPfoRrRdcJWBTXsP5u97M/FAIMA-Mobile-App?scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2%3A1171&node-id=2-1199&page-id=0%3A1&show-proto-sidebar=1&t=Q8Vhg66U1WqBL0xR-1' },
            // { label: 'Case Study', url: '#' },
        ],
    },
    {
        id: 'revive',
        title: 'Revive – Homecare Healthcare Services',
        description:
            'Revive is a comprehensive home healthcare mobile app connecting patients, doctors, nurses, and clinics through seamless service bookings, virtual consultations, appointment management, digital payments, and personalized healthcare experiences.',
        tags: [
            'UI/UX Design',
            'Mobile App Design',
            'Healthcare UX',
            'Figma',
            'User Journey Mapping',
            'Multi-Role UX',
            'Wireframing',
            'Prototyping',
            'Design System',
            'AI-Assisted Design'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/00f8Vk35zKiTdwBpB2IYf6/Revive-Homecare-Health-Services?node-id=769-744&viewport=-12503%2C4316%2C0.47&t=B0bANqPdIVhijqLM-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=769%3A597&show-proto-sidebar=1&page-id=0%3A1' },
        ],
    },
    {
        id: 'eve',
        title: 'EVE – Healthcare Marketplace App',
        description:
            'EVE is a multi-vendor healthcare and beauty marketplace app designed for Saudi Arabia, connecting patients, doctors, pharmacies, beauty clinics, and suppliers through seamless product discovery, service bookings, healthcare consultations, and marketplace management.',
        tags: [
            'UI/UX Design',
            'Marketplace App',
            'Healthcare UX',
            'Figma',
            'Design System'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/DyqGlnfot4BeAPPZ1uS9pe/eve-marketplace?node-id=4-5243&p=f&viewport=186%2C-6546%2C0.1&t=dtbLlYig1qeUf9rA-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=4%3A5308&show-proto-sidebar=1&page-id=0%3A1' },
        ],
    },
    {
        id: 'khosla',
        title: 'Khosla Machines',
        description:
            'From our state-of-the-art facility, we design, manufacture, and deploy turnkey packaging systems across six continents — combining German precision, Japanese reliability, and Indian ingenuity in every machine.',
        tags: [
            'UI/UX Design',
            'Marketplace Web App',
            'Ecommerce',
            'Figma',
            'Design System'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/AeJOTdPZ8Bx1j0HpXPM08A/khosla-new?node-id=1-5594&viewport=-2312%2C-336%2C0.23&t=zPDJms0YPnZR8YfB-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A22431&page-id=0%3A1' }
        ],
    },
    {
        id: 'webtunix',
        title: 'Webtunix AI',
        description:
            'Webtunix AI is an AI-powered technology platform showcasing intelligent business solutions, machine learning services, and automation capabilities through a modern, responsive, and user-friendly digital experience.',
        tags: [
            'UI/UX Design',
            'AI & Technology',
            'Corporate Website',
            'Responsive Web Design',
            'Figma',
            'Design System'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/KPwA2mJggeZrCEpRxGzNV5/Webtunix?node-id=225-2&p=f&viewport=74%2C97%2C0.02&t=WxwGTLofQjZ3EHQR-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1' }
        ],
    },
    {
        id: 'elevorz',
        title: 'Elevorz – HR Management System',
        description:
            'Elevorz is a comprehensive HR management platform designed to simplify employee management, attendance tracking, shift scheduling, leave management, payroll processing, and HR operations through an intuitive and modern digital experience.',
        tags: [
            'UI/UX Design',
            'HRMS',
            'SaaS Platform',
            'Dashboard Design',
            'Figma',
            'Design System'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/NjjwG4zNwL2FshGXloFzj9/HRMS?page-id=0%3A1&node-id=63-146&starting-point-node-id=63%3A146&show-proto-sidebar=1&t=OXTs8RqE7uZ0Hk7H-1' }
        ],
    },
];

// ─── Web Designing Projects ────────────────────────────────────────────────────
const frontendProjectsData: Project[] = [
    {
        id: 'airtech',
        title: 'Airtech International',
        description:
            'Designed and developed a professional corporate website for Airtech International, showcasing industrial products, engineering solutions, and company expertise through responsive layouts, intuitive navigation, and a modern digital experience.',
        tags: ['Web Design', 'Drupal', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'https://airtech.com/' },
        ],
    },
    {
        id: 'gurukul',
        title: 'Gurukul Global School, Chandigarh',
        description:
            'Designed and developed a responsive school website showcasing academic programs, admissions, campus facilities, achievements, and school activities through intuitive navigation, engaging visuals, and a user-friendly digital experience.',
        tags: ['Web Design', 'PHP', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'https://www.gurukulglobal.com/' },
        ],
    },
    // {
    //     id: 'alumnigurukul',
    //     title: 'Alumni Gurukul Global School',
    //     description:
    //         'Developed a dedicated alumni networking platform connecting former students through alumni profiles, community engagement, events, and school updates, featuring responsive interfaces and streamlined user experiences.',
    //     tags: [
    //         'Web Development',
    //         'PHP',
    //         'HTML',
    //         'CSS',
    //         'JavaScript',
    //         'Next.js',
    //         'NestJS'
    //     ],
    //     caseStudyUrl: '#',
    //     modalLinks: [
    //         {
    //             label: 'Live Website',
    //             url: 'https://alumni.gurukulglobal.com/'
    //         },
    //     ],
    // },
    {
        id: 'angels',
        title: 'Angels Roofing Accessories',
        description:
            'Designed and developed a professional business website highlighting roofing accessories, product offerings, and manufacturing solutions through structured product presentations, responsive layouts, and seamless navigation.',
        tags: [
            'WordPress',
            'Elementor',
            'PHP',
            'Custom Plugin Development'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            {
                label: 'Live Website',
                url: 'https://www.outsourcedbookeeping.com/'
            },
        ],
    },
    {
        id: 'ivy',
        title: 'IVY Shimla',
        description:
            'Designed and developed a responsive educational institution website showcasing academic programs, admissions, campus facilities, and institutional achievements with engaging visuals, structured content, and intuitive navigation.',
        tags: ['Web Design', 'PHP', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'http://www.ivyshimla.com/' },
        ],
    },
    {
        id: 'mra-pkl',
        title: 'MRA Panchkula',
        description:
            'Developed a modern, responsive school website highlighting academic excellence, admission information, campus facilities, student activities, and institutional achievements through clean UI design and user-friendly navigation.',
        tags: ['Web Design', 'PHP', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'https://www.mrapkl.com/' },
        ],
    },
    {
        id: 'learningpath',
        title: 'Learning Path School',
        description:
            'Designed and developed an engaging educational website showcasing academic programs, admissions, school activities, and campus facilities with responsive layouts, intuitive navigation, and a modern visual experience.',
        tags: [
            'WordPress',
            'Elementor',
            'PHP',
            'Custom Plugin Development'
        ],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'https://www.learningpaths.in/' },
        ],
    },
    {
        id: 'dps',
        title: 'DPS Nalagarh',
        description:
            'Designed and developed a professional school website presenting academic programs, admission details, campus infrastructure, achievements, and student activities through responsive design and seamless user navigation.',
        tags: ['Web Design', 'PHP', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'https://www.dpsnalagarh.com/' },
        ],
    },
    {
        id: 'gvps',
        title: 'Golden Valley Public School, Baddi',
        description:
            'Developed a responsive educational website highlighting academic offerings, admission information, school events, and campus facilities through clean interface design, organized content, and intuitive navigation.',
        tags: ['Web Design', 'PHP', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            { label: 'Live Website', url: 'https://www.gvpsbaddi.in/' },
        ],
    },
    {
        id: 'shivalik',
        title: 'Shivalik Scholars School, Baddi',
        description:
            'Designed and developed a modern school website showcasing academic programs, admissions, campus facilities, student achievements, and school activities with responsive layouts and a seamless browsing experience.',
        tags: ['Web Design', 'PHP', 'HTML', 'CSS', 'JavaScript'],
        caseStudyUrl: '#',
        modalLinks: [
            {
                label: 'Live Website',
                url: 'http://shivalikscholarsschool.com/'
            },
        ],
    },
];

// ─── Tab config ────────────────────────────────────────────────────────────────
const tabs = [
    { label: 'Product Case Studies', icon: <AssignmentOutlinedIcon />, data: caseStudiesData },
    { label: 'UI/UX Projects', icon: <DesignServicesOutlinedIcon />, data: uiuxProjectsData },
    { label: 'Web Designing & Frontend Projects', icon: <WebOutlinedIcon />, data: frontendProjectsData },
];

// ─── Reusable card grid ────────────────────────────────────────────────────────
function ProjectGrid({
    items,
    onOpen,
}: {
    items: Project[];
    onOpen: (project: Project) => void;
}) {
    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {items.map((item) => (
                <Box
                    key={item.id}
                    onClick={() => onOpen(item)}
                    sx={{
                        flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 24px)', md: '1 1 calc(33.333% - 24px)' },
                        maxWidth: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(33.333% - 16px)' },
                        display: 'flex',
                        flexDirection: 'column',
                        bgcolor: '#fff',
                        borderRadius: '16px',
                        p: 3,
                        border: '1px solid #F1F5F9',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                            boxShadow: '0 12px 24px -10px rgba(0, 0, 0, 0.08)',
                            borderColor: '#E2E8F0',
                            transform: 'scale(1.02)',
                        },
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#0F172A', mb: 1.5, lineHeight: 1.3 }}
                    >
                        {item.title}
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{ color: '#475569', fontSize: '0.85rem', lineHeight: 1.6, mb: 3 }}
                    >
                        {item.description}
                    </Typography>

                    <Box sx={{ mt: 'auto' }}>
                        {/* Tags */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 2 }}>
                            {item.tags.map((tag, tIdx) => (
                                <Chip
                                    key={tIdx}
                                    label={tag}
                                    size="small"
                                    sx={{
                                        bgcolor: '#F3E8FF',
                                        color: '#9333EA',
                                        fontSize: '0.72rem',
                                        fontWeight: 600,
                                        borderRadius: '8px',
                                        height: '24px',
                                        '& .MuiChip-label': { px: 1 },
                                    }}
                                />
                            ))}
                        </Box>

                        {/* Watch Video Button */}
                        {item.videoUrl && (
                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<PlayArrowOutlinedIcon />}
                                onClick={(e) => { e.stopPropagation(); onOpen(item); }}
                                sx={{
                                    mb: 2,
                                    textTransform: 'none',
                                    borderRadius: '20px',
                                    borderColor: '#C084FC',
                                    color: '#9333EA',
                                    fontWeight: 600,
                                    fontSize: '0.75rem',
                                    px: 1.8,
                                    py: 0.4,
                                    '&:hover': { borderColor: '#A855F7', bgcolor: '#FAF5FF' },
                                }}
                            >
                                Watch Video
                            </Button>
                        )}

                        {/* View Link */}
                        <Box sx={{ pt: 2, borderTop: '1px solid #E2E8F0', display: 'flex', alignItems: 'center' }}>
                            <Link
                                underline="none"
                                onClick={(e) => { e.stopPropagation(); onOpen(item); }}
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 0.8,
                                    color: '#334155',
                                    fontSize: '0.825rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    '&:hover': { color: '#9333EA' },
                                }}
                            >
                                <LaunchIcon sx={{ fontSize: 16 }} />
                                View project
                            </Link>
                        </Box>
                    </Box>
                </Box>
            ))}
        </Box>
    );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function ProductCaseStudies() {
    const [activeTab, setActiveTab] = useState(0);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const handleOpen = (project: Project) => setSelectedProject(project);
    const handleClose = () => setSelectedProject(null);

    return (
        <Box
            id="product-case-studies"
            sx={{
                position: 'relative',
                backgroundImage: "url('/bg1.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                backgroundRepeat: 'no-repeat',
                minHeight: '100%',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.07)',
                    zIndex: 0,
                    pointerEvents: 'none',
                },
            }}
        >
            <Container maxWidth="lg" sx={{ py: 8, position: 'relative', zIndex: 1 }}>

                {/* Section Header */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <TrendingUpIcon sx={{ color: '#0D9488', fontSize: 26 }} />
                        <Typography
                            variant="h4"
                            component="h2"
                            sx={{ fontWeight: 800, color: '#1E293B', fontSize: { xs: '1.75rem', md: '2.25rem' } }}
                        >
                            Projects & Case Studies
                        </Typography>
                    </Box>

                    {/* Tabs */}
                    <Tabs
                        value={activeTab}
                        onChange={(_, newValue) => setActiveTab(newValue)}
                        variant={isMobile ? 'scrollable' : 'standard'}
                        scrollButtons={isMobile ? true : false}
                        allowScrollButtonsMobile
                        sx={{
                            minHeight: 44,
                            p: '8px',
                            background: '#faf5fe',
                            borderRadius: '50px',
                            width: { xs: '100%', md: 'fit-content' },

                            '& .MuiTabs-flexContainer': { gap: '6px' },
                            '& .MuiTabs-indicator': { display: 'none' },

                            '& .MuiTab-root': {
                                minHeight: 42,
                                minWidth: 'auto',
                                px: { xs: 1.5, sm: 2 },
                                borderRadius: '24px',
                                textTransform: 'none',
                                fontSize: { xs: '13px', sm: '15px' },
                                fontWeight: 500,
                                color: '#555',
                                transition: 'all 0.2s ease',
                            },
                            '& .MuiTab-root.Mui-selected': {
                                color: '#1a1a1a',
                                backgroundColor: '#fff',
                                boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                            },
                            '& .MuiTab-root:hover:not(.Mui-selected)': {
                                backgroundColor: '#f0e8fc',
                            },
                            '& .MuiSvgIcon-root': { fontSize: '16px' },
                        }}
                    >
                        {tabs.map((tab) => (
                            <Tab
                                key={tab.label}
                                icon={tab.icon}
                                iconPosition="start"
                                label={tab.label}
                            />
                        ))}
                    </Tabs>
                </Box>

                {/* Active Tab Cards */}
                <ProjectGrid items={tabs[activeTab].data} onOpen={handleOpen} />

                {/* Modal */}
                <Dialog
                    open={Boolean(selectedProject)}
                    onClose={handleClose}
                    maxWidth="sm"
                    fullWidth
                    slotProps={{
                        paper: {
                            sx: { borderRadius: '20px', overflow: 'auto', bgcolor: '#FFFFFF' },
                        },
                    }}
                >
                    {selectedProject && (
                        <Box sx={{ position: 'relative' }}>
                            {/* Close Button */}
                            <IconButton
                                onClick={handleClose}
                                sx={{
                                    position: 'absolute',
                                    top: 12, right: 12,
                                    bgcolor: 'rgba(255,255,255,0.9)',
                                    zIndex: 10,
                                    '&:hover': { bgcolor: '#fff' },
                                }}
                            >
                                <CloseIcon fontSize="small" />
                            </IconButton>

                            {/* Video */}
                            {selectedProject.videoUrl && (
                                <Box sx={{ position: 'relative', width: '100%', pt: '56.25%', bgcolor: '#000' }}>
                                    <Box
                                        component="iframe"
                                        src={selectedProject.videoUrl}
                                        title={selectedProject.title}
                                        sx={{
                                            position: 'absolute',
                                            top: 0, left: 0,
                                            width: '100%', height: '100%',
                                            border: 0,
                                        }}
                                    />
                                </Box>
                            )}

                            {/* Body */}
                            <DialogContent sx={{ p: 3 }}>
                                <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 800, fontSize: '1.25rem', color: '#0F172A', mb: 1.5, lineHeight: 1.3 }}
                                >
                                    {selectedProject.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, mb: 3 }}
                                >
                                    {selectedProject.description}
                                </Typography>

                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 3 }}>
                                    {selectedProject.tags.map((tag, idx) => (
                                        <Chip
                                            key={idx}
                                            label={tag}
                                            size="small"
                                            sx={{
                                                bgcolor: '#F3E8FF',
                                                color: '#9333EA',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                borderRadius: '8px',
                                                height: '26px',
                                            }}
                                        />
                                    ))}
                                </Box>

                                {selectedProject.modalLinks && selectedProject.modalLinks.length > 0 && (
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, pt: 1 }}>
                                        {selectedProject.modalLinks.map((linkItem, idx) => (
                                            <Link
                                                key={idx}
                                                href={linkItem.url}
                                                target="_blank"
                                                underline="none"
                                                sx={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: 1,
                                                    color: '#334155',
                                                    fontSize: '0.875rem',
                                                    fontWeight: 600,
                                                    '&:hover': { color: '#9333EA' },
                                                }}
                                            >
                                                <LaunchIcon sx={{ fontSize: 18, color: '#64748B' }} />
                                                {linkItem.label}
                                            </Link>
                                        ))}
                                    </Box>
                                )}
                            </DialogContent>
                        </Box>
                    )}
                </Dialog>
            </Container>
        </Box>
    );
}
