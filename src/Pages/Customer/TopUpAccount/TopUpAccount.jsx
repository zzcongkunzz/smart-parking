import React, {useEffect, useState} from "react";
import {
    Alert,
    Box,
    Button,
    ButtonGroup,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    TextField,
    Typography
} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {usePaymentCallBackMutation, usePayMutation} from "../../../Stores/Api/service";
import {storeSlice} from "../../../Stores/Reducer";

export default function TopUpAccount() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [customAmount, setCustomAmount] = useState('');


    const userId = useSelector((state) => state.storeReducer.user.id);


    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;


    // API
    const [pay, payResult] = usePayMutation();
    const [paymentCallBack, paymentCallBackResult] = usePaymentCallBackMutation();


    useEffect(() => {
        // Lấy query string từ URL
        const queryString = window.location.search;

        const newUrl = window.location.origin + window.location.pathname; // Giữ nguyên origin và pathname
        window.history.replaceState(null, '', newUrl);

        console.log("queryString", queryString);

        async function fetchPaymentCallBack() {
            await paymentCallBack({
                queryString: queryString,
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log(originalPromiseResult);

                    const transactionHistory = originalPromiseResult;
                    if(transactionHistory?.status === 0) {
                        if (transactionHistory?.user != null){
                            dispatch(storeSlice.actions.paymentSuccess(transactionHistory?.user?.balance));
                            setNotification({
                                openNotification: true,
                                messageNotification: `Nạp ${formatCurrency(transactionHistory.amount)} vào tài khoản thành công.`,
                                severityNotification: "success"
                            });
                        }
                    }
                    else{
                        setNotification({
                            openNotification: true,
                            messageNotification: 'Nạp tiền vào tài khoản thất bại.',
                            severityNotification: "error"
                        });
                    }


                })
                .catch((ex) => {
                    console.log("Exception: ,", ex)
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Nạp tiền vào tài khoản thất bại.',
                        severityNotification: "error"
                    });
                })
        }

        if(queryString != null && queryString !== ''){
            fetchPaymentCallBack();
        }

    }, []);

    const handleAmountClick = (value) => {
        setCustomAmount(value);
    };

    const handleCustomAmountChange = (event) => {
        const inputValue = event.target.value.replace(/[^0-9]/g, ''); // Lọc ký tự không phải số
        const numericValue = inputValue ? parseInt(inputValue, 10) : 0; // Chuyển đổi thành số
        setCustomAmount(numericValue);
    };

    const handleSubmit = async () => {
        // Handle submit logic here
        console.log("Selected amount:", customAmount);

        await pay({
            userId: userId,
            amount: customAmount,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                window.location.href = originalPromiseResult;
                // dispatch(storeSlice.actions.login(originalPromiseResult));
                // navigate('/login')

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Hệ thống đang bị lỗi vui lòng quay trở lại sau.',
                    severityNotification: "error"
                });
            })
    };

    // Hàm định dạng số thành tiền tệ Việt Nam
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND'}).format(value);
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
                backgroundColor: '#1C0E2A',
                color: 'white',
                padding: 4,
                borderRadius: 2,
                maxWidth: 1000,
                mx: 'auto',
                mt: 5,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            }}
        >
            <Typography variant="body1" sx={{mb: 2}}>
                Khi có tiền trong tài khoản trả trước hệ thống sẽ tự động kích hoạt thanh toán cho phí gửi xe của quý
                khách.
            </Typography>

            <FormControl fullWidth variant="filled" sx={{mb: 3}}>
                <InputLabel sx={{color: 'white'}}>Hình thức thanh toán</InputLabel>
                <Select defaultValue="VNPay" sx={{backgroundColor: '#332756', color: 'white'}}>
                    <MenuItem value="VNPay">Cổng thanh toán VNPay</MenuItem>
                </Select>
            </FormControl>

            <Typography variant="body2" sx={{mb: 1}}>
                Số tiền muốn nạp:
            </Typography>

            <ButtonGroup size="large" variant="outlined" fullWidth sx={{mb: 2}}>
                {[100000, 250000, 500000, 750000, 1000000].map((value) => (
                    <Button
                        key={value}
                        onClick={() => handleAmountClick(value)}
                        sx={{
                            color: 'white',
                            borderColor: '#6C63FF',
                            '&.Mui-selected': {backgroundColor: '#6C63FF', color: 'white'},

                        }}
                    >
                        {formatCurrency(value)}
                    </Button>
                ))}
            </ButtonGroup>

            <TextField
                variant="filled"
                fullWidth
                placeholder="Nhập số tiền tùy chỉnh"
                value={formatCurrency(customAmount)}
                onChange={handleCustomAmountChange}
                sx={{
                    backgroundColor: '#332756',
                    input: {color: 'white'},
                    mb: 4,
                }}
            />
            <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{
                    backgroundColor: '#6C63FF',
                    '&:hover': {backgroundColor: '#5a51d6'},
                    color: 'white',
                    mb: 2,
                }}
                onClick={() => {
                    navigate('/');
                }}
            >
                Hủy bỏ
            </Button>
            <Button
                fullWidth
                variant="contained"
                onClick={handleSubmit}
                sx={{
                    backgroundColor: '#6C63FF',
                    '&:hover': {backgroundColor: '#5a51d6'},
                    color: 'white',
                }}
            >
                Nạp tiền
            </Button>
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