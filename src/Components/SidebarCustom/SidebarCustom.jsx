import './SidebarCustom.css'
import { Link } from 'react-router-dom';
import {useState} from "react";
import {Box, Button, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText} from "@mui/material";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function SidebarCustom() {
    const [open, setOpen] = useState(false);

    const toggleDrawer = (isOpen) => () => {
        setOpen(isOpen);
    };

    const list = () => (
        <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
        >
            <List>
                <ListItem button>
                    <ListItemText primary="Quản lý tài khoản" />
                </ListItem>
                <ListItem button>
                    <ListItemText primary="Quản lý loại xe" />
                </ListItem>
                <ListItem button>
                    <ListItemText primary="Quản lý chỗ đỗ xe" />
                </ListItem>
                <ListItem button>
                    <ListItemText primary="Quản lý báo cáo thống kê" />
                </ListItem>
            </List>
        </Box>
    );

    return (<>
        <div
            style={{
                width: '100%',
                height: '100%',
                background: 'rgb(151,145,145)',
                cursor: 'pointer',
                display: 'flex',
                JustifyContent: 'center',
                alignItems: 'center',
            }}
            onClick={toggleDrawer(true)}
        >
                <ArrowForwardIosIcon
                    sx={{width: '100%',}}
                ></ArrowForwardIosIcon>
        </div>
        <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
            {list()}
        </Drawer>
    </>)
}