import {useDispatch, useSelector} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import {
    useTransactionHistoryDeleteMutation,
    useTransactionHistoryGetQueryMutation
} from "../../../../../Stores/Api/service";
import React, {useEffect, useState} from "react";
import {formatCurrency, formatTime, getTransactionStatus, getTransactionType} from "../../../../../constants/Format";
import {
    Alert,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle, FormControl, InputLabel, MenuItem, Select,
    Snackbar,
    TextField, Typography,
} from "@mui/material";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import Paper from "@mui/material/Paper";
import {DataGrid} from "@mui/x-data-grid";
import {TransactionType} from "../../../../../constants/TransactionType";
import {TransactionStatus} from "../../../../../constants/TransactionStatus";

export default function TransactionHistoryManagement() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const UserId = queryParams.get('userId');

    const role = useSelector((state) => state.storeReducer.userSelected.role);

    // API
    const [getQueryApi, getQueryApiResult] = useTransactionHistoryGetQueryMutation();
    const [deleteApi, deleteApiResult] = useTransactionHistoryDeleteMutation();


    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    const [filter, setFilter] = React.useState({
        UserId: UserId
    })
    const [paginationModel, setPaginationModel] = useState({page: 0, pageSize: 5});
    const {page, pageSize} = paginationModel;

    const [openDialog, setOpenDialog] = useState(false);
    const [selectedId, setSelectedId] = useState(null); // Dùng để lưu ID của phần tử sẽ xóa

    const [totalItems, setTotalItems] = useState(0);

    const [rows, setRow] = useState([]);

    const columns = [
        {field: 'id', headerName: 'ID', width: 300},
        {
            field: 'transactionType', headerName: 'Loại giao dịch', width: 200,
            valueGetter: (params) => {
                return (getTransactionType(params))
            },
        },
        {
            field: 'transactionTime', headerName: 'Thời gian giao dịch', width: 150,
            valueGetter: (params) => {
                return (formatTime(params))
            },
        },
        {
            field: 'amount', headerName: 'Số tiền', width: 150,
            renderCell: (params) => {
                const amount = params.row.amount;
                if(role == 'customer'){
                    return params.row.transactionType == TransactionType.TOP_UP_ACCOUNT.value ?
                        <Chip label={formatCurrency(amount)} color="success" variant="outlined" /> :
                        <Chip label={formatCurrency(amount)} color="error" variant="outlined" />
                }
                else {
                    return ( <Chip label={formatCurrency(amount)} color="success" variant="outlined" />)
                }
            },
        },
        {
            field: 'remainingAmount', headerName: 'Số dư',
            valueGetter: (params) => {
                return (formatCurrency(params))
            },
        },
        {
            field: 'status', headerName: 'Trạng thái', width: 150,
            renderCell: (params) => {
                const status = params.row.status;
                const label =  getTransactionStatus(status);
                return (status == TransactionStatus.SUCCESS.value ?
                        <Chip label={label} color="success" variant="outlined" /> :
                        status == TransactionStatus.FAILURE.value ?
                            <Chip label={label} color="error" variant="outlined" />:
                            <Chip label={label} color="warning" variant="outlined" />
                )
            },
        },
        {
            field: 'edit',
            headerName: 'Chỉnh sửa',
            width: 150,
            renderCell: (params) => {
                // console.log(params);
                const enable = Object.keys(filter).length == 1 && page == 0 && rows.length > 0 &&  params.id == rows[0].id ;

                return (<Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/transactionHistory/${params.id}`)}
                    disabled={!enable}
                >
                    Chỉnh sửa
                </Button>)
            },
        },
        {
            field: 'delete',
            headerName: 'Xóa',
            width: 150,
            renderCell: (params) => {
                // console.log(params);
                const enable = Object.keys(filter).length == 1 && page == 0 && rows.length > 0 &&  params.id == rows[0].id;
                return (<Button
                    variant="contained"
                    color="error"
                    onClick={() => handleOpenDialog(params.id)}
                    disabled={!enable}
                >
                    Xóa
                </Button>)
            },
        },
    ];

    useEffect(() => {
        fetchGetQuery({
            pageIndex: page + 1,
            pageSize: pageSize,
            includeProperties: '',
            filter: filter,
            orderBy: 'TransactionTime',
            sortDirection: 'DESC',
        });
    }, [paginationModel, filter]);

    const fetchGetQuery = async (parameters) => {
        await getQueryApi({
            parameters
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                const data = originalPromiseResult;
                if (data != null) {
                    setRow(data.items);
                    setTotalItems(Number(data.totalItem));
                }

            })
            .catch((ex) => {

            })
    }

    const fetchGeDelete = async (id) => {
        console.log(id);
        await deleteApi({
            id
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                const data = originalPromiseResult;
                if (data != null) {
                    const updatedRows = rows.filter(row => row.id !== id);
                    setRow(updatedRows)
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa thành công.',
                        severityNotification: "success"
                    });
                } else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa thất bại.',
                        severityNotification: "error"
                    });
                }
            })
            .catch((ex) => {

            })
    }

    const formik = useFormik({
        initialValues: {
            Id: '',
            TransactionType: '',
            Amount: null,
            Status: '',
        },
        validationSchema: Yup.object({
            Id: Yup.string(),
            TransactionType: Yup.number().nullable(),
            Amount: Yup.number()
                .typeError('Số tiền phải là một số hợp lệ')
                .positive('Số tiền phải lớn hơn 0')
                .nullable(),
            Status: Yup.number().nullable(),
        }),
        onSubmit: (values) => {
            console.log('Form Values:', values);

            const filter = {
                UserId: UserId
            };

            // Kiểm tra các thuộc tính của initialValues và thêm vào filter nếu không phải null hoặc ""
            Object.keys(values).forEach((key) => {
                if (values[key] != null && values[key] !== "") {
                    filter[key] = values[key];
                }
            });

            setFilter(filter)
        },
    });

    const handlePaginationChange = (newPaginationModel) => {
        setPaginationModel(newPaginationModel);
    };

    // Mở dialog
    const handleOpenDialog = (id) => {
        setSelectedId(id);
        setOpenDialog(true);
    };

    // Đóng dialog
    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedId(null);
    };

    // Xử lý khi người dùng xác nhận xóa
    const handleDelete = async () => {
        if (selectedId !== null) {
            // Thực hiện xóa phần tử từ API
            await fetchGeDelete(selectedId);
        }
        handleCloseDialog();
    };


    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    const handleAmountChange = (event) => {
        const inputValue = event.target.value.replace(/[^0-9]/g, '');
        if(inputValue == ''){
            formik.setFieldValue('Amount', null);
        }
        else {
            // Lọc ký tự không phải số
            const numericValue = inputValue ? parseInt(inputValue, 10) : 0; // Chuyển đổi thành số
            formik.setFieldValue('Amount', Number(numericValue)); // Cập nhật giá trị vào formik
        }

    };

    return (<>
        <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={2}>
                <Grid container size={"grow"} justifyContent={"space-between"} paddingRight={"10px"}>
                    <TextField
                        id="Id"
                        name="Id"
                        label="ID"
                        variant="filled"
                        sx={{ width: '23%' }}
                        value={formik.values.Id}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.Id && Boolean(formik.errors.Id)}
                        helperText={formik.touched.Id && formik.errors.Id}
                    />

                    {/* Trường TransactionType */}
                    <FormControl
                        variant="filled"
                        sx={{ width: '23%' }}
                        error={formik.touched.TransactionType && Boolean(formik.errors.TransactionType)}
                    >
                        <InputLabel>Loại giao dịch</InputLabel>
                        <Select
                            id="TransactionType"
                            name="TransactionType"
                            value={formik.values.TransactionType}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {Object.values(TransactionType).map((type) => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={'all'} value={''}>
                                {'Xóa lựa chọn'}
                            </MenuItem>
                        </Select>
                        {formik.touched.TransactionType && formik.errors.TransactionType && (
                            <Typography color="error" variant="caption">
                                {formik.errors.TransactionType}
                            </Typography>
                        )}
                    </FormControl>

                    {/* Trường Amount */}
                    <TextField
                        id="Amount"
                        name="Amount"
                        label="Số tiền"
                        variant="filled"
                        sx={{ width: '23%' }}
                        value={formik.values.Amount != null ? formatCurrency(formik.values.Amount) : formik.values.Amount}
                        onChange={handleAmountChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.Amount && Boolean(formik.errors.Amount)}
                        helperText={formik.touched.Amount && formik.errors.Amount}
                    />

                    {/* Trường Status */}
                    <FormControl
                        variant="filled"
                        sx={{ width: '23%' }}
                        error={formik.touched.Status && Boolean(formik.errors.Status)}
                    >
                        <InputLabel>Trạng thái</InputLabel>
                        <Select
                            id="Status"
                            name="Status"
                            value={formik.values.Status}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {Object.values(TransactionStatus).map((status) => (
                                <MenuItem key={status.value} value={status.value}>
                                    {status.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={'all'} value={''}>
                                {'Xóa lựa chọn'}
                            </MenuItem>
                        </Select>
                        {formik.touched.Status && formik.errors.Status && (
                            <Typography color="error" variant="caption">
                                {formik.errors.Status}
                            </Typography>
                        )}
                    </FormControl>
                </Grid>
                <Grid size={2} container justifyContent="center" alignItems="center">
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{}}
                    >
                        Tìm kiếm
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={() => navigate(`/transactionHistory/null`)}
                        sx={{}}
                    >
                        Thêm mới
                    </Button>
                </Grid>
            </Grid>
        </form>

        <Paper sx={{height: 400, width: '100%', marginTop: '30px'}}>
            <DataGrid
                rows={rows}
                columns={columns}
                paginationMode="server"
                paginationModel={paginationModel}
                onPaginationModelChange={handlePaginationChange}
                pageSizeOptions={[5, 20, 50, 100]}
                rowCount={totalItems}
                // checkboxSelection
                loading={getQueryApiResult.isLoading}
                sx={{border: 0}}
            />
        </Paper>

        {/* Dialog xác nhận xóa */}
        <Dialog open={openDialog} onClose={handleCloseDialog}>
            <DialogTitle>Xác nhận xóa</DialogTitle>
            <DialogContent>
                Bạn chắc chắn muốn xóa phần tử có id: {selectedId}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCloseDialog} color="primary">
                    Hủy bỏ
                </Button>
                <Button onClick={handleDelete} color="secondary">
                    Xóa
                </Button>
            </DialogActions>
        </Dialog>

        {/*Thông báo*/}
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