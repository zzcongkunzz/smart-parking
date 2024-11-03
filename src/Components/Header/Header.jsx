import './Header.css'
import {Avatar, Menu, MenuItem, Typography} from "@mui/material";
import React from "react";
import {useSelector} from "react-redux";
import {ROLE_ADMIN, ROLE_CUSTOMER, ROLE_STAFF} from "../../constants/roles";
import {useNavigate} from "react-router-dom";
import {adminMenuItem, customerMenuItem, publicMenuItem, staffMenuItem} from "../../constants/MenuItem";

function stringToColor(string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
        hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = '#';

    for (i = 0; i < 3; i += 1) {
        const value = (hash >> (i * 8)) & 0xff;
        color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
}

function stringAvatar(name) {
    return {
        sx: {
            bgcolor: stringToColor(name),
            marginRight: "40px",
            cursor: 'pointer',
        },
        children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
    };
}


export default function Header({title}) {
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const ACCESS_TOKEN = useSelector((state) => state.storeReducer.ACCESS_TOKEN);
    const ROLE = useSelector((state) => state.storeReducer.ROLES);
    const admin = ROLE_ADMIN == ROLE;
    const staff = ROLE_STAFF == ROLE;
    const customer = ROLE_CUSTOMER == ROLE;
    const userInformation = useSelector((state) => state.storeReducer.user);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const renderMenuItem = (menuItem) => {
        return menuItem.map((item, index) => {
            let url = item.url;
            if (url === '/user/myUserId') {
                url = `/user/${userInformation.id}`
            }

            return <MenuItem
                onClick={() => {
                    navigate(url)
                    handleClose();
                }}
                key={index}
            >{item.title}</MenuItem>
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND'}).format(amount);
    };

    return (<>
            <header className="las-header">
                <nav className="las-header-navBar">
                    <div className="las-header-Logo">
                        <a href="/">
                            <img className="las-header-logo" src={`${process.env.PUBLIC_URL}/logo.png`} alt="logo"/>
                        </a>
                        <Typography variant="h5" align={"center"} sx={{marginLeft: "10px"}}>
                            {title}
                        </Typography>
                    </div>

                    {ACCESS_TOKEN &&
                        <div className="las-header-info">
                            <div className="las-header-info-item">
                                <Typography variant="h6" align={"center"} sx={{marginRight: "10px"}}>
                                    {userInformation.fullName}
                                </Typography>
                                <Avatar {...stringAvatar(`${userInformation.fullName}`)}
                                        aria-controls={open ? 'basic-menu' : undefined}
                                        aria-haspopup="true"
                                        aria-expanded={open ? 'true' : undefined}
                                        onClick={handleClick}
                                />
                                <Menu
                                    id="basic-menu"
                                    anchorEl={anchorEl}
                                    open={open}
                                    MenuListProps={{
                                        'aria-labelledby': 'basic-button',
                                    }}
                                    onClose={handleClose}

                                >
                                    {/* Public Routes */}
                                    {renderMenuItem(publicMenuItem)}

                                    {/* Admin Routes */}
                                    {admin && renderMenuItem(adminMenuItem)}

                                    {/* Staff Routes */}
                                    {staff && renderMenuItem(staffMenuItem)}

                                    {/* Customer Routes */}
                                    {customer && renderMenuItem(customerMenuItem)}

                                </Menu>
                            </div>
                            {customer &&
                                <div className="las-header-info-item">
                                    <Typography variant="h6" align={"center"} sx={{marginRight: "20px"}}>
                                        Số dư: {formatCurrency(userInformation.balance)}
                                    </Typography>
                                </div>
                            }
                        </div>
                    }
                </nav>
            </header>
        </>
    );
}