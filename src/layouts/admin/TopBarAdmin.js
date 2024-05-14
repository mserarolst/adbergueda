import React, { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import clsx from "clsx";
import PropTypes from "prop-types";
import {
	AppBar,
	Avatar,
	Box,
	Hidden,
	IconButton,
	Toolbar,
	Typography,
	useMediaQuery,
} from "@mui/material";
import { Input, Menu } from "@mui/icons-material";
import { makeStyles } from "@mui/styles";
import theme from "../../theme";

const useStyles = makeStyles((theme) => ({
	root: {
		"& .MuiToolbar-root": {
			// boxShadow: '#00000020 1px 3px 20px 1px ',
			// backgroundColor: "white",
			borderBottom: "1px solid #181818",
			backgroundColor: theme.color.gradient,
		},
	},
	color: {
		"& .MuiToolbar-root": {
			backgroundColor: theme.palette.background.main,
		},
	},
	logo: {
		height: "70px !important",
		"& .cls-1": {
			fill: 'white',
		},
	},
}));

const TopBarAdmin = ({ className, onMobileNavOpen, ...rest }) => {
	const classes = useStyles();
	let navigate = useNavigate();
	const [user, setUser] = useState();
	const matches = useMediaQuery("(min-width:960px)");

	useEffect(() => {
		const u = localStorage.getItem("user");
		setUser(JSON.parse(u));
	}, []);

	const logOut = () => {
		// logout();
		localStorage.removeItem("user");
		localStorage.removeItem("isLoggedIn");
		navigate("/");
	};

	return (
		<AppBar
			className={clsx(
				classes.root,
				matches ? classes.white : classes.color
			)}
			elevation={0}
			{...rest}
		>
			<Toolbar>
				<RouterLink to="/">
					{/* <Icon
						alt="Logo Match Maker"
						className={classes.logo}
						width={80}
					/> */}

					<img src={'logo'} style={{paddingTop: '10px', paddingBottom:'10px', height: 100, margin: 0}} className='Menu-logo'/>
				</RouterLink>
				<Box flexGrow={1} />

				<Hidden>
					<Hidden mdDown>
						<Box
							display="flex"
							alignItems={"center"}
							justifyContent="space-between"
						>
							<Box m={2} display="flex" alignItems={"center"}>
								<Avatar sx={{ width: 30, height: 30 }} />
								<Box textAlign={"left"} ml={2}>
									<Typography variant="menuDash">
										{user?.name}
									</Typography>
								</Box>
							</Box>
						</Box>
					</Hidden>
					{/* <IconButton onClick={() => logOut()}>
						<Input color="secondary" />
					</IconButton> */}
				</Hidden>
				<Hidden mdUp>
					<IconButton
						color="primary"
						onClick={() => onMobileNavOpen()}
					>
						<Menu style={{ fill: 'white' }} />
					</IconButton>
				</Hidden>
			</Toolbar>
		</AppBar>
	);
};

TopBarAdmin.propTypes = {
	className: PropTypes.string,
	onMobileNavOpen: PropTypes.func,
};

export default TopBarAdmin;
