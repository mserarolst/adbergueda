import React from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
// import { ReactComponent as Icon } from "../../assets/img/logo_inv.svg";
import { Facebook, Instagram, Twitter } from "@mui/icons-material";
import { Container } from "@mui/system";
import InstagramIcon from '@mui/icons-material/Instagram';
import GoogleIcon from '@mui/icons-material/Google';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import { useNavigate } from 'react-router';

const Footer = ({text_footer, subtext_footer}) => {
    let navigate = useNavigate();

	return (
		<Box sx={{backgroundColor: 'white', display: 'flex', justifyContent: 'center'}}>
			<Typography variant="footer">{text_footer}</Typography>
		</Box>
	);
};

export default Footer;
