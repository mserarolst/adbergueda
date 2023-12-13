import { Link, SvgIcon, Typography } from "@mui/material";
import { Box, color } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router';
// import LogoIcon from "../../components/elements/LogoIcon";
// import { ReactComponent as LogoIcon } from "../../components/elements/LogoIcon";
import SearchIcon from '@mui/icons-material/Search';
import { motion, AnimatePresence } from "framer-motion";

const Menu = (props) => {

	const navigate = useNavigate();
	const [selectedTab, setSelectedTab] = useState(null);


	return (
		<header 
			style={{
				backgroundColor: 'white', 
				height: 60,
				display: 'flex',
				justifyContent: 'space-between',
				paddingTop: 10
			}}>
				<Link href={'/'}>
					<img src="https://adbergueda-web.s3.amazonaws.com/uploads/web/logo/1/ADB___BTF.png" style={{width: 300, height: 32.85, objectFit: 'contain', margin: '10px 0 0 10px', marginLeft: '10px'}}/>
				</Link>
			<Box sx={{display: "flex",  alignItems: 'center'}}>
				{props.menu?.map((item, index) => {
					return (
						<Link href={'/'+item.slug}  mx={2} display={'flex'} sx={{textDecoration: 'none'}}> 
							<Typography variant="menu">{item.name}</Typography>
							{item.id === selectedTab ? (
								<motion.div className="underline" layoutId="underline" />
							) : null}
						</Link>
					)
				})}
				<Box mx={2} display={'flex'} sx={{cursor: 'pointer'}}> 
					<SearchIcon htmlColor="#575756"/>
				</Box>
			</Box>
		</header>
	);
}

export default Menu;
