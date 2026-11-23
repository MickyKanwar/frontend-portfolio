"use client";

import { useState } from "react";
import {
    Box,
    Typography,
    Tabs,
    Tab,
    Card,
    CardContent,
    useMediaQuery,
    useTheme,
    Container,
} from "@mui/material";

import LaptopOutlinedIcon from "@mui/icons-material/LaptopOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import TranslateOutlinedIcon from "@mui/icons-material/TranslateOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import Certificates from "./certificate";
import ExperienceFlexGrid from "./experiance";
import EducationFlexGrid from "./education";
import {
    FaChartLine,
} from "react-icons/fa";

type CardItem = {
    title: string;
    description: string;
    tags: string[];
    icon: React.ReactNode;
    action?: string;
};

const skills: CardItem[] = [
    {
        title: "Product Management",
        description:
            "Product Discovery, User Research, PRDs, User Stories, Product Strategy, Roadmapping, Backlog Prioritization, Feature Definition, MVP Planning, Product Metrics, A/B Testing, Stakeholder Management",
        tags: [
            "Product Strategy",
            "Discovery",
            "PRDs",
            "Roadmapping",
        ],
        icon: <LaptopOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "Technical Product Skills",
        description:
            "Next.js, React, TypeScript, JavaScript, Node.js, NestJS, REST APIs, MongoDB, PostgreSQL, Material UI, Tailwind CSS, Git, Docker, AWS, API Integration",
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "APIs",
            "AWS",
        ],
        icon: <CodeOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "Project Management",
        description:
            "Agile Product Development, Sprint Planning, Backlog Management, Jira, Confluence, Cross-functional Collaboration, Release Planning, Task Prioritization, Engineering Coordination",
        tags: [
            "Agile",
            "Jira",
            "Sprint Planning",
            "Backlog",
        ],
        icon: <AssignmentOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "UX & Product Design",
        description:
            "User Research, User Personas, Customer Journey Mapping, Information Architecture, Wireframing, Usability Testing, UX Flows, Prototyping, Design Thinking",
        tags: [
            "User Research",
            "UX Strategy",
            "Prototyping",
            "Usability",
        ],
        icon: <DesignServicesOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "Data & Product Analytics",
        description:
            "Product Metrics, Funnel Analysis, User Behavior Analysis, Feature Adoption, Retention Analysis, A/B Testing, Dashboarding and Data-driven Product Decision Making",
        tags: [
            "Product Metrics",
            "Mixpanel",
            "Power BI",
            "A/B Testing",
        ],
        icon: <FaChartLine />,
        action: "View skills",
    },
    {
        title: "Communication & Collaboration",
        description:
            "Stakeholder Communication, Cross-functional Collaboration, Product Documentation, Requirement Gathering, Technical Discussions, Presentations, Workshops and Engineering-Team Alignment",
        tags: [
            "Stakeholder Management",
            "Documentation",
            "Presentations",
            "Collaboration",
        ],
        icon: <ForumOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "Product & Design Tools",
        description:
            "Jira, Confluence, Figma, Mixpanel, Power BI, Postman, Microsoft Excel, DBeaver, GitLab, GitHub and modern product development workflows",
        tags: [
            "Figma",
            "Jira",
            "Mixpanel",
            "Postman",
        ],
        icon: <BuildOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "AI & Emerging Technology",
        description:
            "AI-assisted Product Development, Generative AI, AI Product Ideation, Prompt Engineering, AI Prototyping and modern AI-powered development workflows using ChatGPT, Claude, Lovable and other AI tools",
        tags: [
            "Generative AI",
            "ChatGPT",
            "Claude",
            "AI Products",
        ],
        icon: <PsychologyOutlinedIcon />,
        action: "View skills",
    },
    {
        title: "Languages",
        description:
            "Professional communication and collaboration across English, Hindi and Tamil, with a strong focus on clear product documentation and stakeholder communication",
        tags: [
            "English",
            "Hindi",
            "Tamil",
        ],
        icon: <TranslateOutlinedIcon />,
        action: "View skills",
    },
];

const certificates: CardItem[] = [
    {
        title: "Product Management",
        description:
            "Product strategy, user research, PRDs, roadmap planning, prioritization and product analytics.",
        tags: [
            "Product Strategy",
            "PRD",
            "Analytics",
        ],
        icon: <WorkspacePremiumOutlinedIcon />,
        action: "View certificate",
    },
    {
        title: "Frontend Development",
        description:
            "React, Next.js, TypeScript, Material UI and modern frontend architecture.",
        tags: [
            "React",
            "Next.js",
            "TypeScript",
        ],
        icon: <CodeOutlinedIcon />,
        action: "View certificate",
    },
    {
        title: "Agile & Scrum",
        description:
            "Agile methodologies, sprint planning, backlog management and stakeholder collaboration.",
        tags: [
            "Agile",
            "Scrum",
            "Sprint Planning",
        ],
        icon: <AssignmentOutlinedIcon />,
        action: "View certificate",
    },
];

const experience: CardItem[] = [
    {
        title: "Product Manager",
        description:
            "Working on product strategy, requirements, user stories, roadmap planning and cross-functional coordination.",
        tags: [
            "Product Strategy",
            "Roadmap",
            "Stakeholders",
        ],
        icon: <WorkOutlineOutlinedIcon />,
        action: "View experience",
    },
    {
        title: "Frontend Developer",
        description:
            "Building responsive web applications using React, Next.js, TypeScript and Material UI.",
        tags: [
            "React",
            "Next.js",
            "TypeScript",
            "MUI",
        ],
        icon: <CodeOutlinedIcon />,
        action: "View experience",
    },
    {
        title: "UI/UX Designer",
        description:
            "Designing dashboards, mobile applications, design systems and user-centric product experiences.",
        tags: [
            "Figma",
            "UX Research",
            "Design Systems",
        ],
        icon: <DesignServicesOutlinedIcon />,
        action: "View experience",
    },
];

const education: CardItem[] = [
    {
        title: "MBA",
        description:
            "Business and management studies with focus on analytics, product management and strategic decision making.",
        tags: [
            "Business",
            "Analytics",
            "Strategy",
        ],
        icon: <SchoolOutlinedIcon />,
        action: "View education",
    },
    {
        title: "Product Management",
        description:
            "Product discovery, market research, personas, JTBD, product strategy and growth frameworks.",
        tags: [
            "JTBD",
            "Product Strategy",
            "Growth",
        ],
        icon: <LaptopOutlinedIcon />,
        action: "View education",
    },
    {
        title: "Technical Education",
        description:
            "Strong foundation in web development, programming, databases and modern software technologies.",
        tags: [
            "Development",
            "Programming",
            "Databases",
        ],
        icon: <CodeOutlinedIcon />,
        action: "View education",
    },
];

const tabData = [
    {
        label: "Skills",
        icon: <LaptopOutlinedIcon />,
        data: skills,
    },
    {
        label: "Certificates",
        icon: <WorkspacePremiumOutlinedIcon />,
        data: certificates,
    },
    {
        label: "Experience",
        icon: <WorkOutlineOutlinedIcon />,
        data: experience,
    },
    {
        label: "Education",
        icon: <SchoolOutlinedIcon />,
        data: education,
    },
];

export default function MeInNutshell() {
    const [activeTab, setActiveTab] = useState(0);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const currentData = tabData[activeTab].data;

    return (
        <Box id="me-in-nut-shell"
            sx={{
                mx: "auto",
                my: '60px',
                px: { xs: 2, sm: 3 },
                background: '#fff'
            }}
        >
            <Container>
                {/* Heading */}
                <Typography
                    sx={{
                        fontSize: { xs: "28px", sm: "40px" },
                        fontWeight: 700,
                        color: "#173677",
                        mb: 2,
                    }}
                >

                </Typography>
                <Typography
                    variant="h4"
                    component="h2"
                    sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.75rem', md: '2.25rem' },
                        color: "#000",
                        mb: 2,
                    }}
                >
                    Me In A Nutshell
                </Typography>

                {/* Tabs */}
                <Tabs
                    value={activeTab}
                    onChange={(_, newValue) => setActiveTab(newValue)}
                    variant={isMobile ? "scrollable" : "standard"}
                    scrollButtons={false}
                    sx={{
                        minHeight: 44,
                        mb: 3,
                        p: '10px',
                        background: '#faf5fe',
                        borderRadius: '50px',

                        "& .MuiTabs-flexContainer": {
                            gap: "6px",
                        },

                        "& .MuiTabs-indicator": {
                            display: "none",
                        },

                        "& .MuiTab-root": {
                            minHeight: 42,
                            minWidth: "auto",
                            px: 2,
                            borderRadius: "24px",
                            textTransform: "none",
                            fontSize: "16px",
                            fontWeight: 500,
                            color: "#000000",
                            transition: "all 0.2s ease",
                        },

                        "& .MuiTab-root.Mui-selected": {
                            color: "#333",
                            backgroundColor: "#fff",
                        },

                        "& .MuiTab-root:hover": {
                            backgroundColor: "#f7f7f7",
                        },

                        "& .MuiSvgIcon-root": {
                            fontSize: '16px',
                        },
                    }}
                >
                    {tabData.map((tab) => (
                        <Tab
                            key={tab.label}
                            icon={tab.icon}
                            iconPosition="start"
                            label={tab.label}
                        />
                    ))}
                </Tabs>

                {/* Cards */}
                {activeTab === 1 ? (
                    <Certificates />
                ) : activeTab === 2 ? (
                    <ExperienceFlexGrid />
                ) : activeTab === 3 ? (
                    <EducationFlexGrid />
                ) : (
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, 1fr)",
                                lg: "repeat(3, 1fr)",
                            },
                            gap: "20px",
                        }}
                    >
                        {currentData.map((item, index) => (
                            <Card
                                key={`${item.title}-${index}`}
                                elevation={0}
                                sx={{
                                    backgroundColor: "#f8fafc",
                                    border: "1px solid #e7ebf0",
                                    borderRadius: "17px",
                                    boxShadow: "0 2px 5px rgba(20, 30, 50, 0.08)",
                                    minHeight: "auto",
                                    display: "flex",
                                    flexDirection: "column",
                                    transition: "all 0.25s ease",

                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow: "0 10px 25px rgba(20, 30, 50, 0.10)",
                                    },
                                }}
                            >
                                <CardContent
                                    sx={{
                                        p: "28px !important",
                                        display: "flex",
                                        flexDirection: "column",
                                        flex: 1,
                                    }}
                                >
                                    {/* Title */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1.2,
                                            mb: 2,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                color: "#a96f56",
                                                display: "flex",
                                                alignItems: "center",

                                                "& svg": {
                                                    fontSize: "23px",
                                                },
                                            }}
                                        >
                                            {item.icon}
                                        </Box>

                                        <Typography
                                            sx={{
                                                fontSize: "20px",
                                                lineHeight: 1.45,
                                                fontWeight: 700,
                                                color: "#172033",
                                            }}
                                        >
                                            {item.title}
                                        </Typography>
                                    </Box>

                                    {/* Description */}
                                    <Typography
                                        sx={{
                                            fontSize: "14px",
                                            lineHeight: 1.6,
                                            color: "#52627a",
                                        }}
                                    >
                                        {item.description}
                                    </Typography>

                                    {/* Tags */}
                                    {/* <Box
                                        sx={{
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: "7px",
                                            mb: "auto",
                                        }}
                                    >
                                        {item.tags.map((tag) => (
                                            <Box
                                                key={tag}
                                                sx={{
                                                    px: 1.2,
                                                    py: 0.55,
                                                    borderRadius: "6px",
                                                    backgroundColor: "#f1e5ff",
                                                    color: "#8b00ff",
                                                    fontSize: "13px",
                                                    fontWeight: 500,
                                                    lineHeight: 1.4,
                                                }}
                                            >
                                                {tag}
                                            </Box>
                                        ))}
                                    </Box> */}

                                    {/* Divider */}
                                    {/* <Box
                                        sx={{
                                            height: "1px",
                                            backgroundColor: "#dfe4ea",
                                            my: 2.5,
                                        }}
                                    /> */}

                                    {/* Bottom action */}
                                    {/* <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                            cursor: "pointer",
                                            color: "#3c4c64",

                                            "&:hover": {
                                                color: "#111827",
                                            },
                                        }}
                                    >
                                        <OpenInNewOutlinedIcon
                                            sx={{
                                                fontSize: 18,
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: "15.5px",
                                                fontWeight: 500,
                                            }}
                                        >
                                            {item.action}
                                        </Typography>
                                    </Box> */}
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                )}
            </Container>
        </Box>
    );
}