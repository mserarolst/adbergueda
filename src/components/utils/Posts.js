import { Box, Skeleton, Typography } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

// import Swiper core and required modules
import { Navigation, Pagination, Autoplay, FreeMode, Thumbs, EffectFade } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { useCallback, useState } from "react";

export default function Posts({ posts, width, loading }) {
    
    
	return (
            
                    
            <Box height={'100%'} position={'relative'}>
                
                {
                    loading ?

                    <motion.div
                        className="box"
                        initial={{ opacity: 0, scale: 1, x:-200 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: 0,
                            ease: [0, 0.71, 0.2, 1.01]
                        }}
                    >
                        <Box style={{ border: "1px solid #EEEEEC" }}>
                            <Skeleton height={500} variant="rectangular" animation="wave" sx={{ bgcolor: 'grey.600', border: 'none' }}/>
                        </Box>
                    </motion.div> 
                    :
                    posts.map((post, index) => {
                        return (
                                
                                <Box
                                    style={{
                                        backgroundImage: `url(`+post.image+`)`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                        height: "500px",
                                        backgroundColor: 'white',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: width,
                                        
                                    }}
                                    key={index}
                                >
                                    <Box
                                        sx={{
                                            backgroundColor: 'white',
                                            position: 'absolute',
                                            bottom: 0,
                                            height: '100px',
                                            width: '100%'
                                        }}
                                    >
                                        <Typography variant="body1">
                                            {post.title}
                                        </Typography>
                                    </Box>
                                </Box>
                        )
                })}
            </Box>
            

        
	);
}
