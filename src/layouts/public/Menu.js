import { Link, SvgIcon, Typography } from "@mui/material";
import { Box, color } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router';
// import LogoIcon from "../../components/elements/LogoIcon";
// import { ReactComponent as LogoIcon } from "../../components/elements/LogoIcon";
import SearchIcon from '@mui/icons-material/Search';
import { motion, AnimatePresence } from "framer-motion";
import '../../App.css';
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
						<Link key={index} href={'/'+item.slug}  mx={2} display={'flex'} sx={{textDecoration: 'none', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center'}}> 
							<Typography variant="menu">{item.name}</Typography>
							{('/'+item.slug) === window.location.pathname ? (
								<motion.div
									className="box"
									initial={{ width: 0 }}
									animate={{ width: 50, backgroundColor: item.color, height: 2, display: 'flex', justifyContent: 'center', position: 'absolute', bottom: -3 }}
								>
								</motion.div>
							) : null}
						</Link>
					)
				})}
				<Link href={'/noticies'}  mx={2} display={'flex'} sx={{textDecoration: 'none', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center'}}> 
					<Typography variant="menu">{'notícies'}</Typography>
					{('/noticies') === window.location.pathname ? (
						<motion.div
							className="box"
							initial={{ width: 0 }}
							animate={{ width: 50, backgroundColor: '#cccccc', height: 2, display: 'flex', justifyContent: 'center', position: 'absolute', bottom: -3 }}
						>
						</motion.div>
					) : null}
				</Link>
				<Box mx={2} display={'flex'} sx={{cursor: 'pointer'}} onClick={() => {props.setOpen(!props.open)}}> 
					<SearchIcon htmlColor="#575756"/>
				</Box>
			</Box>
		</header>
	);
}

export default Menu;
