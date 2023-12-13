import React, { useEffect, useState } from "react";
import Page from "../../components/layouts/Page";
import { get } from "../../API/API";
import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import Caixa from "../../components/utils/Caixa";

function Home(props) {

    const [loading, setLoading] = useState(true);
    const [pages, setPages] = useState([]);
    const [menu, setMenu] = useState([]);
    const [background, setBackground] = useState([]);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const obtenir = async () => {
            const { result, message } = await get("menu");
            setMenu(result);
            setLoading(false);
        };
        obtenir();

        const obtenirPages = async () => {
            const { result, message } = await get("pages");
            setPages(result);
            setLoading(false);
        };
        obtenirPages();

        const obtenirPosts = async () => {
            const { result, message } = await get("posts");
            setPosts(result.slice(0, 24));
            setLoading(false);
        };
        obtenirPosts();

        const obtenirBackground = async () => {
            const { result, message } = await get("background");
            setBackground(result);
            setLoading(false);
        };
        obtenirBackground();
    }, []);
	
	function getGridSize(size) {
        switch (size) {
            case "1":
                return 4;
            case "2":
                return 6;
            case "3":
                return 12;
            default: 
                return 4
        }
    }
    
    return (
        <Page title="ADBerguedà" timeout={3000} padding={10} paddingTop={60}>
            {/* <Box>
                <img src={background?.background} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
            </Box> */}
            <Box 
                display='flex' 
                position={'relative'} 
                height={'90vh'} 
                width={'100%'} 
                margin={'auto'} 
                sx={{
                    backgroundColor: "white",
                    backgroundImage: `url(`+background?.background+`)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    overflowY: 'auto'
                }}
            >
                <Grid container spacing={2}>
                    <Grid item md={6} xs={12}>
                        <Grid container spacing={1} sx={{padding: 10}}>
                            {menu?.map((pagina, index) => {
                                return (
                                    <Grid key={index} item md={getGridSize(pagina?.size)} xs={getGridSize(pagina?.size)}>
                                        <Caixa data={pagina}/>
                                    </Grid>
                                )
                            })}
                        </Grid>
                    </Grid>
                </Grid>
            </Box>
        </Page>
    );
}

export default Home;
