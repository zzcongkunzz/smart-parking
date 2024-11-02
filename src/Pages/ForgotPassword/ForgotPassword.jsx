import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {useFormik} from "formik";
import * as Yup from "yup";
import {Alert, Box, Button, Snackbar, TextField, Typography} from "@mui/material";
import React from "react";
import {useForgotPasswordMutation, useRegisterMutation} from "../../Stores/Api/service";
import CircularProgress from '@mui/material/CircularProgress';

export default function ForgotPassword() {
    const dispatch = useDispatch();
    const navigate= useNavigate();

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    // API
    const [forgotPassword, forgotPasswordResult] = useForgotPasswordMutation();

    const formik = useFormik({
        initialValues: {
            email: '',
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email('Email không hợp lệ')
                .required('Vui lòng nhập email'),
        }),
        onSubmit: (values) => {
            // Thực hiện đăng nhập với các giá trị từ Formik

            handleForgotPassword(values);
        },
    });

    const handleForgotPassword = async (values) => {
        await forgotPassword({
            email: values.email,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                setNotification({
                    openNotification: true,
                    messageNotification: `Đã gửi mật khẩu mới vào email ${values.email}`,
                    severityNotification: "success"
                });

                // dispatch(storeSlice.actions.login(originalPromiseResult));
                // navigate('/login')

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Email không tồn tại.',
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

    return (<Box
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
            Đăng Kí Tài Khoản
        </Typography>

        <form onSubmit={formik.handleSubmit} style={{width: '100%'}}>

            <TextField
                label="Email"
                variant="outlined"
                fullWidth
                margin="normal"
                id="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                autoComplete="email"
            />

            <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{marginTop: 2}}
                // loading={forgotPasswordResult.isLoading}
            >
                Gửi mật khẩu mới vào email
            </Button>
        </form>

        <Typography variant="body2" sx={{marginTop: 3, cursor: 'pointer'}} onClick={() => {
            navigate('/login')
        }}>
            Bạn muốn quay lại trang <strong>Đăng nhập?</strong>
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

        {forgotPasswordResult.isLoading && <CircularProgress size="3rem"/>}
    </Box>)
}