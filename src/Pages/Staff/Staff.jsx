import React, {useEffect, useRef, useState} from "react";
import {
    Alert,
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import Grid from '@mui/material/Grid2';
import {useLocation, useNavigate} from "react-router-dom";
import {
    useGetNumberOfParkingLotByVehicleTypeMutation,
    useLicensePlateDetectorMutation,
    usePayMutation,
    useVehicleEntryMutation,
    useVehicleExitMutation,
    useVehicleGetByLicensePlateMutation,
    useVehicleTypeGetQueryMutation
} from "../../Stores/Api/service";
import CircularProgress from '@mui/material/CircularProgress';
import {getPaymentMethodType} from "../../constants/Format";
import {PaymentMethod} from "../../constants/PaymentMethod";
import {useDispatch, useSelector} from "react-redux";
import {storeSlice} from "../../Stores/Reducer";
import Paper from "@mui/material/Paper";

export default function Staff() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [imageURL, setImageURL] = useState('');
    const location = useLocation();
    let stream = null;

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    const userId = useSelector((state) => state.storeReducer.user.id);

    // API
    const [vehicleTypeGetQuery, vehicleTypeGetQueryResult] = useVehicleTypeGetQueryMutation();
    const [licensePlateDetector, licensePlateDetectorResult] = useLicensePlateDetectorMutation();
    const [vehicleEntry, vehicleEntryResult] = useVehicleEntryMutation();
    const [vehicleExit, vehicleExitResult] = useVehicleExitMutation();
    const [pay, payResult] = usePayMutation();
    const [vehicleGetByLicense, vehicleGetByLicenseResult] = useVehicleGetByLicensePlateMutation();
    const [getNumberOfParkingLotByVehicleType, getNumberOfParkingLotByVehicleTypeResult] = useGetNumberOfParkingLotByVehicleTypeMutation();

    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [listNumberOfParkingLotByVehicleType, setListNumberOfParkingLotByVehicleType] = useState([]);
    const [vehicleTypeId, setVehicleTypeId] = useState('');
    const [disabledSelectVehicleType, setDisabledSelectVehicleType] = useState(false);
    const [licensePlate, setLicensePlate] = useState('');

    //Lấy ra danh sách các loại xe
    useEffect(() => {
        const fetchData = async () => {
            await vehicleTypeGetQuery({
                parameters: {
                    pageIndex: 1,
                    pageSize: 100,
                    includeProperties: '',
                    filter: {},
                    orderBy: '',
                    sortDirection: '',
                }
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log("VehicleTypes", originalPromiseResult.items);
                    setVehicleTypes(originalPromiseResult.items)
                })
                .catch((ex) => {

                })
        };

        fetchData();


    }, []);

    //Lấy ra thông tin chỗ đỗ của từng loại xe
    useEffect(() => {
        const fetchData = async () => {
            await fetchGetNumberOfParkingLotByVehicleType()
        };

        fetchData();

    }, []);

    useEffect(() => {
        startCamera();

        return () => {
            stopCamera();
        };
    }, []);

    //Đăng kí sự kiện tắt camera khi Url thay đổi
    useEffect(() => {
        // Tắt camera mỗi khi URL thay đổi
        stopCamera();
    }, [location]);

    //Đăng kí sự kiện tắt camera khi chuyển trang
    useEffect(() => {
        // Theo dõi sự kiện visibilitychange
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                stopCamera(); // Dừng camera khi tab bị ẩn
            } else if (document.visibilityState === 'visible') {
                startCamera();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    const startCamera = () => {
        // Yêu cầu truy cập vào camera
        navigator.mediaDevices
            .getUserMedia({video: true})
            .then((mediaStream) => {
                stream = mediaStream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch((err) => {
                console.error('Lỗi khi truy cập camera:', err);
            });
    }

    const stopCamera = () => {
        if (stream) {
            // Dừng tất cả các track của stream để tắt camera
            const tracks = stream.getTracks();
            tracks.forEach((track) => track.stop());
            stream = null; // Xóa stream sau khi đã dừng
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null; // Xóa source video để giải phóng tài nguyên
        }
    };

    //Nhân diện biển số xe
    const captureImage = async () => {
        const canvas = canvasRef.current;
        const video = videoRef.current;

        // Kiểm tra xem video có tồn tại không
        if (!video || !video.videoWidth || !video.videoHeight) {
            console.error('Video is not ready yet.');
            return; // Thoát hàm nếu video chưa sẵn sàng
        }

        console.log("video height", video.videoHeight);

        // Cài đặt kích thước canvas bằng kích thước video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Vẽ video lên canvas
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Tạo đường dẫn ảnh từ canvas và chuyển thành Blob
        canvas.toBlob(async (blob) => {
            if (blob) {
                //Hiển thị hình ảnh chụp lên giao diện
                const url = URL.createObjectURL(blob);
                setImageURL(url);

                // Chuyển blob thành đối tượng File
                const file = new File([blob], 'captured-image.png', {type: 'image/png'});

                // Gọi API để nhận diện biển số
                try {
                    setLicensePlate('');
                    setVehicleTypeId('');

                    // Gọi API sử dụng build.mutation
                    await licensePlateDetector({
                        image: file // Gửi file ảnh đã được chuyển đổi từ blob
                    }).unwrap()
                        .then((originalPromiseResult) => {
                            console.log("ListVehicle", originalPromiseResult);
                            setDisabledSelectVehicleType(false);

                            if (originalPromiseResult?.licensePlate != null && originalPromiseResult?.licensePlate != '') {
                                setLicensePlate(originalPromiseResult.licensePlate);
                                setNotification({
                                    openNotification: true,
                                    messageNotification: 'Nhận diện biển số xe thành công.',
                                    severityNotification: "success"
                                });
                            } else {
                                setNotification({
                                    openNotification: true,
                                    messageNotification: 'Nhận diện biển số xe thất bại.',
                                    severityNotification: "error"
                                });
                            }

                            if (originalPromiseResult?.vehicle != null && originalPromiseResult?.vehicle != '') {
                                setVehicleTypeId(originalPromiseResult.vehicle.vehicleTypeId);
                                setDisabledSelectVehicleType(true);
                                setNotification({
                                    openNotification: true,
                                    messageNotification: 'Nhận diện biển số xe thành công, xe đã được đăng kí trong hệ thống.',
                                    severityNotification: "success"
                                });
                            }

                        })
                        .catch((ex) => {
                            console.error("Error during license plate detection:", ex);
                            setNotification({
                                openNotification: true,
                                messageNotification: 'Ô no hệ thống có lỗi xảy ra rồi.',
                                severityNotification: "error"
                            });
                        });
                } catch (error) {
                    console.error("Failed to send request:", error);
                }
            }
        }, 'image/png');

    };

    const handlevehicleEntry = async () => {
        if (licensePlate == null || licensePlate == '' || vehicleTypeId == null || vehicleTypeId == '') {
            setNotification({
                openNotification: true,
                messageNotification: 'Vui lòng nhập đầy đủ biển số xe và chọn loại xe.',
                severityNotification: "error"
            });
        } else {
            await vehicleEntry({
                licensePlate,
                vehicleTypeId,
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log("vehicleEntry", originalPromiseResult);
                    if (originalPromiseResult != null) {
                        setNotification({
                            openNotification: true,
                            messageNotification: `Thông tin xe vào đã được ghi lại vui lòng di chuyển đến vị trí ${originalPromiseResult?.parkingLotCode}.`,
                            severityNotification: "success"
                        });
                        fetchGetNumberOfParkingLotByVehicleType();
                        setVehicleTypeId('');
                        setLicensePlate('');
                        window.open(`http://localhost:3000/printParkingTicket/${originalPromiseResult.id}`, '_blank');
                    } else {
                        setNotification({
                            openNotification: true,
                            messageNotification: `Bãi xe đã hết vị trí đỗ cho loại xe này`,
                            severityNotification: "error"
                        });
                    }

                })
                .catch((ex) => {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Ô no hệ thống có lỗi xảy ra rồi.',
                        severityNotification: "error"
                    });
                });
        }

    }

    const handlevehicleExit = async () => {
        if (licensePlate == null || licensePlate == '') {
            setNotification({
                openNotification: true,
                messageNotification: 'Vui lòng nhập biển số xe.',
                severityNotification: "error"
            });
        } else {
            await vehicleExit({
                licensePlate,
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log("vehicleExit", originalPromiseResult);

                    if (originalPromiseResult != null) {

                        const data = originalPromiseResult;

                        if (data.paymentMethod == PaymentMethod.PROCESSING_OTHER_PAYMENT.value) {
                            dispatch(storeSlice.actions.licensePlateParkingHistory(data.licensePlate));
                            fetchPay(data.parkingFee);
                        } else {
                            setNotification({
                                openNotification: true,
                                messageNotification: `Số tiền gửi xe đã được thanh toán qua hình thức: ${getPaymentMethodType(data.paymentMethod)}.`,
                                severityNotification: "success"
                            });
                            fetchGetNumberOfParkingLotByVehicleType();
                            setVehicleTypeId('');
                            setLicensePlate('');
                        }
                    } else {
                        setNotification({
                            openNotification: true,
                            messageNotification: `Không tìm thấy thông tin vé vào của xe`,
                            severityNotification: "error"
                        });
                    }

                })
                .catch((ex) => {
                    console.error("Error during license plate detection:", ex);
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Ô no hệ thống có lỗi xảy ra rồi.',
                        severityNotification: "error"
                    });
                });
        }


    }

    const fetchPay = async (customAmount) => {
        console.log("Selected amount:", customAmount);

        await pay({
            userId: userId,
            amount: customAmount,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                window.location.href = originalPromiseResult;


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

    const fetchVehicleGetByLicense = async (licensePlate) => {
        await vehicleGetByLicense({
            licensePlate,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                if (originalPromiseResult != null) {
                    setVehicleTypeId(originalPromiseResult.vehicleTypeId);
                    setDisabledSelectVehicleType(true);
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Tìm thấy thông tin xe trong hệ thống.',
                        severityNotification: "success"
                    });
                } else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Không tìm thấy thông tin xe trong hệ thống.',
                        severityNotification: "warning"
                    });
                    setVehicleTypeId('');
                }

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Hệ thống đang bị lỗi vui lòng quay trở lại sau.',
                    severityNotification: "error"
                });
            })
    }

    const fetchGetNumberOfParkingLotByVehicleType = async () => {
        await getNumberOfParkingLotByVehicleType({}).unwrap()
            .then((originalPromiseResult) => {
                // console.log(originalPromiseResult);
                if (originalPromiseResult != null) {
                    setListNumberOfParkingLotByVehicleType(originalPromiseResult);
                }

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Hệ thống đang bị lỗi vui lòng quay trở lại sau.',
                    severityNotification: "error"
                });
            })
    }

    const handleVehicleTypeIdChange = (event) => {
        setVehicleTypeId(event.target.value);
    };

    const handleLicensePlateChange = (event) => {
        setLicensePlate(event.target.value);
        setDisabledSelectVehicleType(false);
    };

    const handleLicensePlateBlur = async (event) => {
        if (event.target.value != null && event.target.value !== '') {
            await fetchVehicleGetByLicense(event.target.value)
        }

    };

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    return (<>
        {licensePlateDetectorResult.isLoading &&
            <Grid container spacing={3} size={12}
                  style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      zIndex: 1000,  // Đảm bảo CircularProgress nổi lên trên
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                      background: 'rgba(207,207,207,0.5)'
                  }}
            >
                <CircularProgress
                    size={"200px"}
                />
            </Grid>
        }
        <TableContainer
            component={Paper}
            sx={{
                borderRadius: '5px',
                padding: '10px',
            }}
        >
            <Table>
                <TableHead>
                    <TableRow>
                        {/*<TableCell>Vehicle Type ID</TableCell>*/}
                        <TableCell>Tên loại xe</TableCell>
                        <TableCell>Số chỗ đỗ còn trống</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {listNumberOfParkingLotByVehicleType.map((row) => (
                        <TableRow key={row.vehicleTypeId}>
                            {/*<TableCell>{row.vehicleTypeId}</TableCell>*/}
                            <TableCell>{row.vehicleTypeName}</TableCell>
                            <TableCell>{row.count}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        <Grid container spacing={3} size={12}
              sx={{
                  width: '100%',
                  background: 'rgba(46, 51, 73, 1)',
                  minHeight: '90vh',
                  padding: '10px',
              }}
        >
            {/*Video camera và bộ button xử lý*/}
            <Grid container size={12}>
                <Grid size={5}>
                    <Typography variant="h5" align={"center"} color={"White"}>
                        Camera
                    </Typography>
                    <Box
                        component="video"
                        sx={{width: '100%'}}
                        ref={videoRef}
                        autoPlay
                        borderRadius={2}
                    />
                </Grid>
                <Grid size={5}>
                    <Typography variant="h5" align={"center"} color={"White"}>
                        Ảnh
                    </Typography>
                    <Box
                        component="canvas"
                        sx={{
                            width: '100%',
                            display: imageURL == '' ? 'none' : 'block',
                        }}
                        ref={canvasRef}
                        borderRadius={2}
                    />
                    <img
                        src={`${process.env.PUBLIC_URL}/captured-image.png`}
                        alt="Captured"
                        style={{
                            width: '100%',
                            borderRadius: '8px',
                            backgroundColor: 'gray',
                            display: !imageURL == '' ? 'none' : 'block',
                        }}
                    />
                </Grid>
                <Grid size={2} sx={{marginTop: '30px'}}>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        size="large"
                        onClick={captureImage}
                    >
                        chụp ảnh
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        size="large"
                        sx={{marginTop: '30px'}}
                        onClick={handlevehicleEntry}
                    >
                        Xe vào
                    </Button>

                    <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        sx={{marginTop: '30px'}}
                        onClick={handlevehicleExit}
                    >
                        Xe ra
                    </Button>
                </Grid>
            </Grid>

            {/*phát hiện biển số xe và lấy dữ liệu xe*/}
            <Grid container size={12}>
                <Grid size={5}>
                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Loại xe</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={vehicleTypeId}
                            label="Loại xe"
                            // variant="filled"
                            onChange={handleVehicleTypeIdChange}
                            disabled={disabledSelectVehicleType}
                        >
                            {vehicleTypes.map((type) => (
                                <MenuItem key={type.id} value={type.id}>
                                    {type.vehicleTypeName}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid size={5}>
                    <TextField
                        label="Biển số xe"
                        // variant="filled"
                        fullWidth
                        value={licensePlate}
                        onChange={handleLicensePlateChange}
                        onBlur={handleLicensePlateBlur}
                    />
                </Grid>

            </Grid>
        </Grid>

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