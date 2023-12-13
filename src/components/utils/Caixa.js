import { Box, Link, Typography } from "@mui/material";

import { motion, AnimatePresence } from "framer-motion";
export default function Caixa({ data, pages }) {
    const variants = {
		hidden: { opacity: 0, x: 0, y: 50 },
		enter: { opacity: 1, x: 0, y: 0 },
		exit: { opacity: 0, x: 0, y: -100 },
	};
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
                borderRadius: '10px',
                cursor: 'pointer'
            }}
        >
            <Link href={data?.external_link == "" || data?.external_link == null ? '/'+pages?.slug+'/'+data?.url : data.external_link} target={data?.external_link == null ? "_self" : "__blank"}  mx={2} display={'flex'} sx={{textDecoration: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                <img src={data?.icon} style={{width: '65px', height: '65px'}}/>
                <Typography variant="body1" color={"#fff"} textAlign={'center'}>{data?.name}</Typography>
            </Link>
        </Box>
	);
}
