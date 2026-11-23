"use client";

import Image from "next/image";
import {
    Box,
    Typography,
    Card,
    CardContent,
} from "@mui/material";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";

type Certificate = {
    title: string;
    image: string;
    description?: string;
};

const certificates: Certificate[] = [
    {
        title: "Airtribe AI-First Product Management",
        image: "/certificate.jpg",
    },
];

export default function Certificates() {
    return (
        <Box
            sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 3,
            }}
        >
            <Box sx={{
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    lg: "repeat(2, 1fr)",
                },
                gap: "20px",
                display: "grid",
            }}>
                {certificates.map((certificate, index) => (
                    <Card
                        key={index}
                        elevation={0}
                        sx={{
                            width: "100%",
                            backgroundColor: "#fff",
                            border: "1px solid #e5e5e5",
                            borderRadius: "18px",
                            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                            overflow: "hidden",
                        }}
                    >
                        <CardContent
                            sx={{
                                p: {
                                    xs: "20px !important",
                                    sm: "0px !important",
                                },
                            }}
                        >
                            {/* Certificate Title */}
                            <Typography
                                sx={{
                                    fontSize: {
                                        xs: "25px",
                                        sm: "25px",
                                    },
                                    fontWeight: 600,
                                    lineHeight: 1.25,
                                    color: "#303030",
                                    padding: '20px 20px'
                                    
                                }}
                            >
                                {certificate.title}
                            </Typography>

                            {/* Certificate Image */}
                            <Box
                                sx={{
                                    width: "100%",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                }}
                                onClick={() => {
                                    window.open(certificate.image, "_blank");
                                }}
                            >
                                <Box
                                    sx={{
                                        position: "relative",
                                        width: "100%",
                                        maxWidth: "auto",
                                        aspectRatio: "1.6 / 1",
                                        overflow: "hidden",
                                        borderRadius: "3px",
                                        backgroundColor: "#f5f5f5",

                                        transition: "transform 0.25s ease",

                                        "&:hover": {
                                            transform: "scale(1.01)",
                                        },
                                    }}
                                >
                                    <Image
                                        src={certificate.image}
                                        alt={certificate.title}
                                        fill
                                        priority={index === 0}
                                        sizes="(max-width: 700px) 100vw, 700px"
                                        style={{
                                            objectFit: "cover",
                                        }}
                                    />
                                </Box>
                            </Box>

                            {/* Bottom Action */}
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    padding: '10px 20px'
                                }}
                            >
                                <Box
                                    onClick={() =>
                                        window.open(certificate.image, "_blank")
                                    }
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.7,
                                        cursor: "pointer",
                                        color: "#3f5068",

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
                                            fontSize: "14px",
                                            fontWeight: 500,
                                        }}
                                    >
                                        View certificate
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    );
}