import React from "react";
import PublicLayout from "./layouts/public";
import Home from "./views/public/Home";
import Pagina from "./views/public/Pagina";
import SegonaPagina from "./views/public/SegonaPagina";
import TerceraPagina from "./views/public/TerceraPagina";

const routes = (isMobile, web) => [
	{
		path: "/",
		element: <PublicLayout isMobile={isMobile} web={web}/>,
		children: [
			{ path: "/", element: <Home isMobile={isMobile}/> },
			{ path: "/:name", element: <Pagina isMobile={isMobile} web={web}/> },
			{ path: "/:name/:id", element: <SegonaPagina isMobile={isMobile} web={web}/> },
			{ path: "/:name/:id/:desc", element: <TerceraPagina isMobile={isMobile} web={web}/> },

		],
	},
];

export default routes;
