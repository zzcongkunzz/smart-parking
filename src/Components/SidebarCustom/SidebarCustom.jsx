import './SidebarCustom.css'
import {Link, useNavigate} from 'react-router-dom';
import {useState} from "react";
import {Box, Button, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText} from "@mui/material";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import {useDispatch} from "react-redux";

export default function SidebarCustom() {
    const dispatch = useDispatch();
    const navigate= useNavigate();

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
                <ListItemButton
                    onClick={() => {navigate("/")}}
                >
                    <ListItemText primary="Quản lý tài khoản" />
                </ListItemButton>
                <ListItemButton
                    onClick={() => {navigate("/VehicleType")}}
                >
                    <ListItemText primary="Quản lý loại xe" />
                </ListItemButton>
                <ListItemButton
                    onClick={() => {navigate("/ParkingLot")}}
                >
                    <ListItemText primary="Quản lý chỗ đỗ xe" />
                </ListItemButton>
                <ListItemButton
                    onClick={() => {navigate("/ParkingTicket")}}
                >
                    <ListItemText primary="Quản lý vé xe" />
                </ListItemButton>
                <ListItemButton
                    onClick={() => {navigate("/ParkingHistory")}}
                >
                    <ListItemText primary="Quản lý lịch sử gửi xe xe" />
                </ListItemButton>
                <ListItemButton
                    onClick={() => {navigate("/reportManagement")}}
                >
                    <ListItemText primary="Quản lý báo cáo thống kê" />
                </ListItemButton>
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