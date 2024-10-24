import React, {useState} from 'react';
import {TextField, Button, Box, Typography} from '@mui/material';


export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Xử lý đăng nhập ở đây (ví dụ: gửi thông tin đến API)
        console.log('Username:', username);
        console.log('Password:', password);
    };

    return (
        <Box
            sx={{
                width: 300,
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
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <TextField
                    label="Mật khẩu"
                    type="password"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

            <Typography variant="body2" sx={{ marginTop: 3, cursor: 'pointer', textAlign: 'left', width: '100%' }}>
                Quên mật khẩu?
            </Typography>

            <Typography variant="body2" sx={{ marginTop: 3, cursor: 'pointer' }}>
                Chưa có tài khoản? <strong>Đăng ký ngay</strong>
            </Typography>
        </Box>
    );
}