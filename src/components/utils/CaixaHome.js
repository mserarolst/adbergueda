import { Box, Link, Typography } from "@mui/material";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
export default function CaixaHome({ data, isMobile }) {
    const [scale, setScale] = useState(1);

    function onCaixa() {
        setScale(1.03);
    }
    function outCaixa() {
        setScale(1);
    }
	return (
            
        <Box 
            style={{ 
                width: "100%", 
                height: "100%", 
                background: data?.background, 
                display: 'flex', 
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                height: '150px',
                borderRadius: isMobile ? 0 : '10px',
                cursor: 'pointer',
                transform: 'scale('+scale+')',
                transition: '.2s',
                overflow: 'hidden'
            }}
            onMouseEnter={onCaixa}
            onMouseLeave={outCaixa}
        >
            <Link href={data?.external_link == "" || data?.external_link == null ? '/'+data?.url : data.external_link} target={data?.external_link == "" || data?.external_link == null ? "_self" : "_blank"}  mx={2} display={'flex'} sx={{textDecoration: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%'}}>
                <img src={data?.icon} style={{width: '65px', height: '65px', margin: 0}}/>
                <Typography variant="body1" color={"#fff"} textAlign={'center'}>{data?.name}</Typography>
            </Link>
        </Box>
	);
}
