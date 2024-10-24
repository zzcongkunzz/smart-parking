import './Header.css'
import {Avatar, Menu, MenuItem, Typography} from "@mui/material";
import React from "react";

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
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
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
                    {/*<div className="las-header-info">*/}
                    {/*    <div className="las-header-info-item">*/}
                    {/*        <Typography variant="h6" align={"center"} sx={{marginRight: "10px"}}>*/}
                    {/*            Đặng Thành Công*/}
                    {/*        </Typography>*/}
                    {/*        <Avatar {...stringAvatar('Đặng Thành Công')}*/}
                    {/*                aria-controls={open ? 'basic-menu' : undefined}*/}
                    {/*                aria-haspopup="true"*/}
                    {/*                aria-expanded={open ? 'true' : undefined}*/}
                    {/*                onClick={handleClick}*/}
                    {/*        />*/}
                    {/*        <Menu*/}
                    {/*            id="basic-menu"*/}
                    {/*            anchorEl={anchorEl}*/}
                    {/*            open={open}*/}
                    {/*            MenuListProps={{*/}
                    {/*                'aria-labelledby': 'basic-button',*/}
                    {/*            }}*/}
                    {/*            onClose={handleClose}*/}

                    {/*        >*/}
                    {/*            <MenuItem onClick={handleClose}>Thông tin tài khoản</MenuItem>*/}
                    {/*            <MenuItem onClick={handleClose}>Nạp tiền vào tài khoản</MenuItem>*/}
                    {/*            <MenuItem onClick={handleClose}>Lịch sử giao dịch</MenuItem>*/}
                    {/*            <MenuItem onClick={handleClose}>Đăng xuất</MenuItem>*/}
                    {/*        </Menu>*/}
                    {/*    </div>*/}
                    {/*    /!*<div className="las-header-info-item">*!/*/}
                    {/*    /!*    <Typography variant="h6" align={"center"} sx={{marginRight: "20px"}}>*!/*/}
                    {/*    /!*        Số dư: 10.000.000đ*!/*/}
                    {/*    /!*    </Typography>*!/*/}
                    {/*    /!*</div>*!/*/}
                    {/*</div>*/}
                </nav>
            </header>
        </>
    );
}