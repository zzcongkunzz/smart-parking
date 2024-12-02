import './LoginAdminLayout.css'
import Header from "../../Components/Header/Header";
import {Box, createTheme, ThemeProvider} from "@mui/material";
import Footer from "../../Components/Footer/Footer";
import React from "react";
import SidebarCustom from "../../Components/SidebarCustom/SidebarCustom";
import Grid from "@mui/material/Grid2";
import {viVN} from "@mui/material/locale";

const darkTheme = createTheme({
    palette: {
        mode: 'dark', // Chế độ tối
    },
}, viVN);

export default function LoginAdminLayout({title, children}) {
    return (<>

        <Grid container columns={30}>
            <Grid size={1}>
                <ThemeProvider theme={darkTheme}>
                    <SidebarCustom></SidebarCustom>
                </ThemeProvider>
            </Grid>
            <Grid size={"grow"}>
                <Header
                    title={title}
                />
                <ThemeProvider theme={darkTheme}>
                    <Box
                        sx={{
                            width: '100%',
                            background: 'rgba(46, 51, 73, 1)',
                            padding: '20px',
                            minHeight: '90vh',
                        }}
                    >
                        {children}
                    </Box>
                </ThemeProvider>
                <Footer/>
            </Grid>
        </Grid>
    </>)
}