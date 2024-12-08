import React, {useEffect, useRef, useState} from "react";
import html2pdf from "html2pdf.js";
import {Box, Button, Typography} from "@mui/material";
import {useParkingTicketGetQueryMutation} from "../../../Stores/Api/service";
import {useDispatch} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import Grid from "@mui/material/Grid2";
import {formatTime, getParkingTicketType} from "../../../constants/Format";

export default function PrintParkingTicket() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    let {id} = useParams();
    id = id === 'null' ? null : id;

    // API
    const [parkingTicketGetQuery, parkingTicketGetQueryResult] = useParkingTicketGetQueryMutation();

    const [data, setData] = useState(null);
    const reportRef = useRef(null);

    useEffect(() => {
        async function fetchData() {
            await parkingTicketGetQuery({
                parameters: {
                    pageIndex: 1,
                    pageSize: 100,
                    includeProperties: '',
                    filter: {
                        Id: id
                    },
                    orderBy: '',
                    sortDirection: '',
                },
            }).unwrap()
                .then((originalPromiseResult) => {

                    const tmpParkingTicket = originalPromiseResult?.items.length > 0 ? originalPromiseResult.items[0] : null
                    setData(tmpParkingTicket)

                    console.log("tmpParkingTicket", tmpParkingTicket);

                })
                .catch((ex) => {
                    console.log(ex);
                })
        }

        fetchData();
    }, []);

    const printReport = () => {
        const options = {
            filename: 'Vé gửi xe.pdf',
            html2canvas: {scale: 2},
            jsPDF: {
                unit: 'mm',
                format: [105, 105],
                orientation: 'portrait'
            }
        };
        html2pdf()
            .from(reportRef.current)
            .set(options)
            .save();
    };

    return (<>
        {data != null &&
            <center ref={reportRef}>
                <Box
                    sx={{
                        padding: "20px",
                        fontFamily: "Arial, sans-serif",
                        backgroundColor: "white",
                        width: "400px",
                    }}

                >
                    <Typography variant="h4" align="center" gutterBottom>
                        {
                            'SMART PARKING'
                        }
                    </Typography>
                    <Typography variant="h5" align="center" gutterBottom>
                        {
                            'Vé gửi xe'
                        }
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid container size={12} display={'flex'} sx={{textAlign: 'left'}}>
                            <Grid size={6}>Mã Bãi Đỗ Xe:</Grid>
                            <Grid size={6}>{data?.parkingLotCode}</Grid>
                        </Grid>
                        <Grid container size={12} display={'flex'} sx={{textAlign: 'left'}}>
                            <Grid size={6}>Loại Vé:</Grid>
                            <Grid size={6}>{getParkingTicketType(data?.parkingTicketType)}</Grid>
                        </Grid>
                        <Grid container size={12} display={'flex'} sx={{textAlign: 'left'}}>
                            <Grid size={6}>Thời Gian Vào:</Grid>
                            <Grid size={6}>{formatTime(data?.entryTime)}</Grid>
                        </Grid>
                        <Grid container size={12} display={'flex'} sx={{textAlign: 'left'}}>
                            <Grid size={6}>Biển số xe:</Grid>
                            <Grid size={6}>{data?.licensePlate}</Grid>
                        </Grid>
                    </Grid>

                </Box>
            </center>

        }
        <Button onClick={printReport} variant="contained"
                sx={{marginTop: '20px', marginLeft: 'auto', marginRight: '0', display: 'block'}}>
            In vé xe
        </Button>
    </>);
}