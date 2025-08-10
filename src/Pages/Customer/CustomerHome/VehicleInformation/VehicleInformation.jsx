import Grid from "@mui/material/Grid2";
import React, {useEffect, useState} from "react";
import {
    Alert,
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle, Snackbar,
    TextField,
    Typography
} from "@mui/material";
import {
    useCalculateParkingFeeMutation,
    useGetMonthlyTicketOfVehicleMutation, useMonthlyTicketCreateMutation, useMonthlyTicketExtensionMutation,
    useParkingTicketGetQueryMutation, useVehicleDeleteMutation
} from "../../../../Stores/Api/service";
import {formatCurrency, formatTime, getParkingTicketType} from "../../../../constants/Format";
import {useDispatch, useSelector} from "react-redux";
import {storeSlice} from "../../../../Stores/Reducer";
import {useNavigate} from "react-router-dom";

export default function VehicleInformation({data}) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    const userbalance = useSelector((state) => state.storeReducer.user.balance);

    const [inParkingLot, setInParkingLot] = React.useState(false);
    const [monthlyTicket, setMonthlyTicket] = React.useState(null);
    const [deletedVehicle, setDeletedVehicle] = React.useState(false);

    const [openDialogMonthlyTicket, setOpenDialogMonthlyTicket] = useState(false);
    const [openDialogParkingTicket, setOpenDialogParkingTicket] = useState(false);

    const [parkingTicket, setParkingTicket] = useState(null);
    const [parkingFee, setParkingFee] = useState(0);
    const [months, setMonths] = useState(1);
    const [monthlyTicketFee, setMonthlyTicketFee] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);

    // API
    const [getMonthlyTicketOfVehicle, getMonthlyTicketOfVehicleResult] = useGetMonthlyTicketOfVehicleMutation();
    const [VehicleDelete, vehicleDeleteResult] = useVehicleDeleteMutation();
    const [parkingTicketGetQuery, parkingTicketGetQueryResult] = useParkingTicketGetQueryMutation();
    const [calculateParkingFee, calculateParkingFeeResult] = useCalculateParkingFeeMutation();
    const [monthlyTicketCreate, monthlyTicketCreateResult] = useMonthlyTicketCreateMutation();
    const [monthlyTicketExtension, monthlyTicketExtensionResult] = useMonthlyTicketExtensionMutation();


    //Lấy ra thông tin vé gửi xe
    useEffect(() => {
        const fetchData = async () => {
            await fetchParkingTicketGetQuery();
        };

        fetchData();

        fetchGetMonthlyTicketOfVehicle();
    }, [])

    //Tính tổng tiền khi số tháng thay đổi
    useEffect(() => {
        const calculatedMonthlyFee = months * data.vehicleType.monthlyParkingFee;
        setMonthlyTicketFee(calculatedMonthlyFee);

        const calculatedParkingFee = parkingFee;
        setParkingFee(parkingFee);

        const calculatedTotalAmount = calculatedMonthlyFee + calculatedParkingFee;
        setTotalAmount(calculatedTotalAmount);
    }, [months, monthlyTicketFee, parkingFee]);

    async function fetchGetMonthlyTicketOfVehicle() {
        await getMonthlyTicketOfVehicle({
            vehicleId: data.id,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                setMonthlyTicket(originalPromiseResult)

            })
            .catch((ex) => {
                console.log(ex);
                setMonthlyTicket(null)
            })
    }
    async function fetchVehicleDelete() {
        await VehicleDelete({
            id: data.id
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log("vehicle deleted", originalPromiseResult);

                if (!!originalPromiseResult) {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa xe thành công.',
                        severityNotification: "success"
                    });
                    setDeletedVehicle(true);
                }
                else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa xe thất bại.',
                        severityNotification: "error"
                    });
                }
            })
            .catch((ex) => {
                console.log(ex);
                setNotification({
                    openNotification: true,
                    messageNotification: 'Xóa xe thất bại.',
                    severityNotification: "error"
                });
            })
    }
    async function fetchMonthlyTicketExtension(id) {
        if (data?.vehicleType.monthlyParkingFee > userbalance){
            setNotification({
                openNotification: true,
                messageNotification: 'Số dư tài khoản không đủ vui lòng nạp thêm.',
                severityNotification: "error"
            });
            return;
        }

        await monthlyTicketExtension({
            id
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                setMonthlyTicket(originalPromiseResult)
                if (!!originalPromiseResult) {

                    dispatch(storeSlice.actions.paymentSuccess(userbalance - data?.vehicleType.monthlyParkingFee));
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Gia hạn vé tháng thành công.',
                        severityNotification: "success"
                    });
                }
                else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Gia hạnvé tháng thất bại.',
                        severityNotification: "error"
                    });
                }
                setOpenDialogMonthlyTicket(false);
            })
            .catch((ex) => {
                console.log(ex);
                setNotification({
                    openNotification: true,
                    messageNotification: 'Đăng kí vé tháng thất bại.',
                    severityNotification: "error"
                });
                setMonthlyTicket(null)
            })
    }


    async function fetchMonthlyTicketCreate() {
        if (totalAmount > userbalance){
            setNotification({
                openNotification: true,
                messageNotification: 'Số dư tài khoản không đủ vui lòng nạp thêm.',
                severityNotification: "error"
            });
            return;
        }
        const purchaseTime = new Date();
        const expiryTime = new Date();
        expiryTime.setMonth(expiryTime.getMonth() + months);

        await monthlyTicketCreate({
            data: {
                vehicleId: data.id,
                purchaseTime: purchaseTime.toISOString(),
                expiryTime: expiryTime.toISOString(),
                price: totalAmount
            },
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                setMonthlyTicket(originalPromiseResult)
                if (!!originalPromiseResult) {
                    console.log(userbalance);
                    console.log(totalAmount);
                    dispatch(storeSlice.actions.paymentSuccess(userbalance - totalAmount));
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Đăng kí vé tháng thành công.',
                        severityNotification: "success"
                    });
                }
                else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Đăng kí vé tháng thất bại.',
                        severityNotification: "error"
                    });
                }
                setOpenDialogMonthlyTicket(false);
            })
            .catch((ex) => {
                console.log(ex);
                setNotification({
                    openNotification: true,
                    messageNotification: 'Đăng kí vé tháng thất bại.',
                    severityNotification: "error"
                });
                setMonthlyTicket(null)
            })
    }

    async function fetchParkingTicketGetQuery() {
        await parkingTicketGetQuery({
            parameters: {
                pageIndex: 1,
                pageSize: 100,
                includeProperties: '',
                filter: {
                    VehicleId: data.id
                },
                orderBy: '',
                sortDirection: '',
            },
        }).unwrap()
            .then((originalPromiseResult) => {
                // console.log("tmpParkingTicket" , originalPromiseResult);

                const tmpParkingTicket = originalPromiseResult?.items.length > 0 ? originalPromiseResult.items[0] : null
                setParkingTicket(tmpParkingTicket)

                if (tmpParkingTicket != null) {
                    setInParkingLot(true);
                } else {
                    setInParkingLot(false);
                }

            })
            .catch((ex) => {
                console.log(ex);
            })
    }
    async function fetchCalculateParkingFee() {
        await calculateParkingFee({
            parkingTicketId: parkingTicket?.id,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log("ParkingFee", originalPromiseResult);
                setParkingFee(originalPromiseResult)


            })
            .catch((ex) => {
                console.log(ex);
            })
    }

    const getElapsedTime = () => {
        const entryTime = new Date(parkingTicket.entryTime + 'z');
        const currentTime = new Date();

        // Tính số milliseconds đã trôi qua
        const elapsedMilliseconds = currentTime - entryTime;

        // Tính số ngày
        const days = Math.floor(elapsedMilliseconds / (1000 * 60 * 60 * 24));

        // Tính số giờ còn lại sau khi trừ đi số ngày
        const hours = Math.floor((elapsedMilliseconds % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        // Tính số phút còn lại sau khi trừ đi số giờ
        const minutes = Math.floor((elapsedMilliseconds % (1000 * 60 * 60)) / (1000 * 60));

        return `${days} ngày, ${hours} giờ, ${minutes} phút`;
    };

    const handleRegisterMonthlyTicket = async () => {
        await fetchMonthlyTicketCreate();
    }

    const onClickBtnMonthlyTicket = async (e) => {
        await fetchGetMonthlyTicketOfVehicle();
        if (parkingTicket != null) {
            await fetchCalculateParkingFee();
        }

        handleOpenDialogMonthlyTicket();
    }

    const onClickBtnParkingTicketInfomation = async (e) => {
        await fetchParkingTicketGetQuery()
        await fetchCalculateParkingFee();
        if (parkingTicket != null) {
            handleOpenDialogParkingTicket()
        }

    }

    const handleDeleteVehicle = async (e) => {
        await fetchVehicleDelete();
    }

    const handleOpenDialogMonthlyTicket = () => setOpenDialogMonthlyTicket(true);

    const handleExtensionMonthlyTicket = async () => {
        if (monthlyTicket != null && monthlyTicket?.id != null) {
            await fetchMonthlyTicketExtension(monthlyTicket?.id);
        }
    };

    const handleCloseDialogMonthlyTicket = () => {
        setOpenDialogMonthlyTicket(false);
        setMonths(1);
    };

    const handleOpenDialogParkingTicket = () => setOpenDialogParkingTicket(true);
    const handleCloseDialogParkingTicket = () => setOpenDialogParkingTicket(false);

    const handleMonthsChange = (event) => {
        setMonths(Number(event.target.value) || 1);
    };

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    return (<>
    {!deletedVehicle &&
        <Box
            sx={{
                backgroundColor: 'white',
                borderRadius: '10px',
                padding: '10px',
                width: '49%',
                minWidth: '585px',
            }}
        >
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Tên xe
                    </Typography>
                </Grid>
                <Grid size={7}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {data.vehicleName}
                    </Typography>
                </Grid>
                <Grid size={2}
                      sx={{textAlign: 'center'}}>
                    {parkingTicket && <Chip label="Trong bãi" color="success"/>}
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Loại xe
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {data.vehicleType.vehicleTypeName}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Biển số xe
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {data.licensePlate}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Màu xe
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {data.color}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container spacing={2} justifyContent={"space-between"}>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    onClick={() => {navigate(`/Vehicle/${data.id}`)}}
                    style={{
                        backgroundColor: (inParkingLot || (monthlyTicket != null)) ? 'rgba(45,48,50,0.7)' : 'rgb(144, 202, 249)'
                    }}
                    disabled={inParkingLot || (monthlyTicket != null)}
                >
                    Sửa thông tin xe
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    onClick={handleDeleteVehicle}
                    style={{
                        backgroundColor: (inParkingLot || (monthlyTicket != null)) ? 'rgba(45,48,50,0.7)' : 'rgb(144, 202, 249)'
                    }}
                    disabled={inParkingLot || (monthlyTicket != null)}
                >
                    Xóa xe
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    onClick={onClickBtnMonthlyTicket}
                >
                    Vé tháng
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    style={{
                        backgroundColor: !inParkingLot ? 'rgba(45,48,50,0.7)' : 'rgb(144, 202, 249)'
                    }}
                    disabled={!inParkingLot}
                    onClick={onClickBtnParkingTicketInfomation}

                >
                    Thông tin gửi xe
                </Button>
            </Grid>
        </Box>

    }
        {/*Thông tin vé tháng*/}
        {(monthlyTicket != null) &&
            <Dialog open={openDialogMonthlyTicket} onClose={handleCloseDialogMonthlyTicket}>
                <DialogTitle>Thông Tin Vé Tháng</DialogTitle>
                <DialogContent dividers>
                    <Typography variant="body1">
                        <strong>Mã Bãi Đỗ Xe:</strong> {monthlyTicket?.parkingLotCode}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Thời Gian Mua:</strong> {formatTime(monthlyTicket?.purchaseTime)}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Thời Gian Hết Hạn:</strong> {formatTime(monthlyTicket?.expiryTime)}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Giá:</strong> {formatCurrency(monthlyTicket?.price)}
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleExtensionMonthlyTicket} color="primary">
                        Gia hạn vé tháng
                    </Button>
                    <Button onClick={handleCloseDialogMonthlyTicket} color="primary">
                        Đóng
                    </Button>
                </DialogActions>
            </Dialog>
        }

        {/*Thông đăng kí vé tháng*/}
        {(monthlyTicket == null) &&
            <Dialog open={openDialogMonthlyTicket} onClose={handleCloseDialogMonthlyTicket}>
                <DialogTitle>Đăng Ký Vé Tháng</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Số tháng"
                        type="number"
                        value={months}
                        onChange={handleMonthsChange}
                        fullWidth
                        margin="normal"
                    />
                    <Typography variant="body1" sx={{ marginTop: 2 }}>
                        <strong>Tiền vé tháng:</strong> {formatCurrency(monthlyTicketFee)}
                    </Typography>
                    <Typography variant="body1" sx={{ marginTop: 1 }}>
                        <strong>Tiền gửi xe:</strong> {formatCurrency(parkingFee)}
                    </Typography>
                    <Typography variant="body1" sx={{ marginTop: 1 }}>
                        <strong>Tổng tiền thanh toán:</strong> {formatCurrency(totalAmount)}
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialogMonthlyTicket} color="primary">
                        Đóng
                    </Button>
                    <Button onClick={handleRegisterMonthlyTicket} color="primary">
                        Đăng ký
                    </Button>
                </DialogActions>
            </Dialog>
        }

        {/*Thông tin vé gửi xe*/}
        {(parkingTicket != null) &&
            <Dialog open={openDialogParkingTicket} onClose={handleCloseDialogParkingTicket}>
                <DialogTitle>Thông Tin Vé Gửi Xe</DialogTitle>
                <DialogContent dividers>
                    <Typography variant="body1">
                        <strong>Mã Bãi Đỗ Xe:</strong> {parkingTicket?.parkingLotCode}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Loại Vé:</strong> {getParkingTicketType(parkingTicket?.parkingTicketType)}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Thời Gian Vào:</strong> {formatTime(parkingTicket?.entryTime)}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Số Giờ Đã Gửi Đến Hiện Tại:</strong> {getElapsedTime()}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Số Tiền Phải Trả:</strong> {formatCurrency(parkingFee)}
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialogParkingTicket} color="primary">
                        Đóng
                    </Button>
                </DialogActions>
            </Dialog>
        }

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