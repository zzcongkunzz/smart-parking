import React, {useState} from 'react';
import {TextField, Button, Box, Typography, Snackbar, Alert} from '@mui/material';
import {useLoginMutation} from "../../Stores/Api/service";
import {storeSlice} from "../../Stores/Reducer";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";


export default function Login() {
    const dispatch = useDispatch();
    const navigate= useNavigate();

    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    // API
    const [login, loginResult] = useLoginMutation();

    const handleLogin = async (e) => {
        e.preventDefault();
        // Xử lý đăng nhập ở đây (ví dụ: gửi thông tin đến API)
        console.log('Username:', userName);
        console.log('Password:', password);

        await login({
            userName: userName,
            password: password,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                setNotification({
                    openNotification: true,
                    messageNotification: 'Đăng nhập thành công',
                    severityNotification: "success"
                });

                    dispatch(storeSlice.actions.login(originalPromiseResult));
                    navigate('*')

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Tài khoản hoặc mật khẩu không chính xác',
                    severityNotification: "error"
                });
            })
    };

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    return (
        <Box
            sx={{
                width: 400,
                padding: 3,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: 3,
                borderRadius: 2,
                backgroundColor: 'white',
                minHeight: '70vh',
            }}
        >
            <Typography variant="h5" gutterBottom>
                Đăng Nhập
            </Typography>

            <form onSubmit={handleLogin} style={{width: '100%'}}>
                <TextField
                    label="Tên đăng nhập"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    autoComplete="username"
                />

                <TextField
                    label="Mật khẩu"
                    type="password"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                />

                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{marginTop: 2}}
                >
                    Đăng nhập
                </Button>
            </form>

            <Typography variant="body2" sx={{marginTop: 3, cursor: 'pointer', textAlign: 'left', width: '100%'}} onClick={() => {navigate('/forgotPassword')}}>
                Quên mật khẩu?
            </Typography>

            <Typography variant="body2" sx={{marginTop: 3, cursor: 'pointer'}} onClick={() => {navigate('/register')}}>
                Chưa có tài khoản? <strong>Đăng ký ngay</strong>
            </Typography>

            <Snackbar
                open={openNotification}
                autoHideDuration={3000}
                onClose={handleCloseNotification}
                anchorOrigin={{vertical: 'top', horizontal: 'center'}}
            >
                <Alert
                    onClose={handleCloseNotification}
                    severity={severityNotification}
                    variant="filled"
                    sx={{width: '100%'}}
                >
                    {messageNotification}
                </Alert>
            </Snackbar>
        </Box>
    );
}