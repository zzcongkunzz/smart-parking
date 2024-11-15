import React, {useEffect} from "react";
import {storeSlice} from "../../../Stores/Reducer";
import {useParkingTicketDeleteByLicensePlateMutation, usePaymentCallBackMutation} from "../../../Stores/Api/service";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {Alert, Snackbar} from "@mui/material";
import {formatCurrency} from "../../../constants/Format";

export default function StaffParkingFee() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const licensePlateParkingHistory = useSelector((state) => state.storeReducer.licensePlateParkingHistory);

    //API
    const [paymentCallBack, paymentCallBackResult] = usePaymentCallBackMutation();
    const [parkingTicketDeleteByLicensePlate, parkingTicketDeleteByLicensePlateResult] = useParkingTicketDeleteByLicensePlateMutation();

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;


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
                    if (transactionHistory?.status === 0) {
                        if (transactionHistory?.user != null) {
                            dispatch(storeSlice.actions.paymentSuccess(transactionHistory?.user?.balance));
                            setNotification({
                                openNotification: true,
                                messageNotification: `Thanh toán ${formatCurrency(transactionHistory.amount)} thành công.`,
                                severityNotification: "success"
                            });
                            fetchParkingTicketDeleteByLicensePlate(licensePlateParkingHistory);
                        }
                    } else {
                        setNotification({
                            openNotification: true,
                            messageNotification: 'Thanh toán thất bại.',
                            severityNotification: "error"
                        });
                    }


                })
                .catch((ex) => {
                    console.log("Exception: ,", ex)
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Thanh toán thất bại.',
                        severityNotification: "error"
                    });
                })
        }

        if (queryString != null && queryString !== '') {
            fetchPaymentCallBack();
            setTimeout(() => {
                navigate('/');
            }, 3000);
        }

    }, []);

    const fetchParkingTicketDeleteByLicensePlate = async (licensePlate) => {
        await parkingTicketDeleteByLicensePlate({
            licensePlate
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log("ParkingTicket deleted", originalPromiseResult);

            })
            .catch((ex) => {
                console.log(ex);
                setNotification({
                    openNotification: true,
                    messageNotification: 'Có lỗi xảy ra rồiii.',
                    severityNotification: "error"
                });
            })
    }

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }


    return (<>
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
    </>)
}