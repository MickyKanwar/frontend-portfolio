"use client";

import { useState } from "react";
import {
    AppBar,
    Toolbar,
    Box,
    Typography,
    Button,
    IconButton,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Link from "next/link";

const navLinks = [
    {
        label: "About",
        href: "#about",
        icon: <PersonOutlineOutlinedIcon />,
    },
    {
        label: "Me In Nut Shell",
        href: "#me-in-nut-shell",
        icon: <AutoAwesomeOutlinedIcon />,
    },
    {
        label: "Product Case Studies",
        href: "#product-case-studies",
        icon: <BusinessCenterOutlinedIcon />,
    },
    {
        label: "Contact Me",
        href: "#contact",
        icon: <MailOutlineOutlinedIcon />,
    },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    return (
        <>
            <AppBar
                position="static"
                elevation={0}
                sx={{
                    backgroundColor: "#ffffff",
                    color: "#172033",
                    borderBottom: "1px solid #e7e7e7",
                }}
            >
                <Toolbar
                    sx={{
                        width: "100%",
                        mx: "auto",
                        minHeight: "86px !important",
                        px: {
                            xs: 2.5,
                            sm: 4,
                            md: 6,
                            lg: 0,
                        },
                        display: "flex",
                        justifyContent: "space-between",
                    }}
                >
                    {/* Logo */}
                    <Box
                        component="a"
                        href="/"
                        sx={{
                            textDecoration: "none",
                            color: "#172033",
                            display: "flex",
                            alignItems: "center",
                            flexShrink: 0,
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: {
                                    xs: "20px",
                                    md: "32px",
                                },
                                fontWeight: 700,
                                letterSpacing: "-0.8px",
                            }}
                        >
                            Mukul Kanwar
                        </Typography>
                    </Box>

                    {/* Desktop Navigation */}
                    {!isMobile && (
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: {
                                    md: 3,
                                    lg: 4,
                                },
                            }}
                        >
                            {navLinks.map((link) => (
                                <Box
                                    key={link.label}
                                    component="a"
                                    href={link.href}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.7,
                                        textDecoration: "none",
                                        color: "#53627a",
                                        fontSize: "16px",
                                        fontWeight: 500,
                                        whiteSpace: "nowrap",
                                        transition: "all 0.2s ease",

                                        "& svg": {
                                            fontSize: "21px",
                                        },

                                        "&:hover": {
                                            color: "#172033",
                                        },

                                        "&:hover svg": {
                                            transform: "translateY(-1px)",
                                        },
                                    }}
                                >
                                    {link.icon}

                                    <Typography
                                        component="span"
                                        sx={{
                                            fontSize: "inherit",
                                            fontWeight: "inherit",
                                            color: "inherit",
                                        }}
                                    >
                                        {link.label}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    )}

                    {/* Download CV */}
                    {!isMobile && (
                        <Button
                            component="a"
                            href="https://space-mycohort-web.sgp1.cdn.digitaloceanspaces.com/2026/07/05/M5ECR14AGCWRFU8Z.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="contained"
                            startIcon={<DownloadOutlinedIcon />}
                            sx={{
                                minWidth: "183px",
                                height: "44px",
                                px: 3,
                                borderRadius: "28px",

                                backgroundColor: "#172033",

                                color: "#ffffff",

                                textTransform: "none",

                                fontSize: "16px",
                                fontWeight: 600,

                                boxShadow:
                                    "0 8px 20px rgba(23, 32, 51, 0.15)",

                                "&:hover": {
                                    backgroundColor: "#0e1525",
                                    boxShadow:
                                        "0 10px 25px rgba(23, 32, 51, 0.22)",
                                },

                                "& .MuiButton-startIcon": {
                                    marginRight: 0.8,
                                },

                                transition: "all 0.25s ease",
                            }}
                        >
                            Download CV
                        </Button>
                    )}

                    {/* Mobile Menu */}
                    {isMobile && (
                        <IconButton
                            onClick={() => setMobileOpen(true)}
                            sx={{
                                color: "#172033",
                            }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
            >
                <Box
                    sx={{
                        width: 300,
                        height: "100%",
                        p: 3,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            mb: 3,
                        }}
                    >
                        <IconButton onClick={() => setMobileOpen(false)}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <List>
                        {navLinks.map((link) => (
                            <ListItemButton
                                key={link.label}
                                component="a"
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                sx={{
                                    borderRadius: "10px",
                                    mb: 1,
                                    gap: 1,

                                    "& svg": {
                                        color: "#53627a",
                                    },
                                }}
                            >
                                {link.icon}

                                <ListItemText
                                    primary={
                                        <Typography
                                            component="span"
                                            sx={{
                                                fontSize: "16px",
                                                fontWeight: 500,
                                            }}
                                        >
                                            {link.label}
                                        </Typography>
                                    }
                                />
                            </ListItemButton>
                        ))}
                    </List>

                    <Button
                        component="a"
                        href="/resume.pdf"
                        download
                        fullWidth
                        variant="contained"
                        startIcon={<DownloadOutlinedIcon />}
                        sx={{
                            mt: 3,
                            height: 48,
                            borderRadius: "25px",
                            backgroundColor: "#172033",
                            textTransform: "none",
                            fontSize: "16px",
                            fontWeight: 600,

                            "&:hover": {
                                backgroundColor: "#0e1525",
                            },
                        }}
                    >
                        <a href="https://space-mycohort-web.sgp1.cdn.digitaloceanspaces.com/2026/07/05/M5ECR14AGCWRFU8Z.pdf" target="_blank" rel="noopener noreferrer">
                            Download CV
                        </a>
                    </Button>
                </Box>
            </Drawer>
        </>
    );
}