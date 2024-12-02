import './LoginLayout.css'
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import {Box, createTheme, ThemeProvider} from "@mui/material";
import React from "react";
import {viVN} from "@mui/material/locale";

const darkTheme = createTheme({
    palette: {
        mode: 'dark', // Chế độ tối
    },
}, viVN);

export default function LoginLayout({title, children}) {
    return (<>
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
            >{children}</Box>
        </ThemeProvider>
        <Footer/>
    </>)
}