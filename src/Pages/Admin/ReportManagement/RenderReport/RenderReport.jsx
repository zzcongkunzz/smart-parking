import {
    Box, Button,
    List,
    ListItem, ListItemText,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";
import Paper from "@mui/material/Paper";
import {useEffect, useRef, useState} from "react";
import html2pdf from 'html2pdf.js';
import {useReportMutation} from "../../../../Stores/Api/service";
import {formatCurrency} from "../../../../constants/Format";

export default function RenderReport({month, year}) {

    // API
    const [report, reportResult] = useReportMutation();

    const [dataReport, setDataReport] = useState([]);

    const totalRevenue = dataReport.reduce((total, item) => total + item.revenue, 0);

    const reportRef = useRef(null);

    useEffect(() => {
        async function fetchData() {
                await report({
                    month,
                    year
                }).unwrap()
                    .then((originalPromiseResult) => {
                        console.log(originalPromiseResult);
                        setDataReport(originalPromiseResult)
                    })
                    .catch((ex) => {

                    })
        }

        fetchData();
    }, []);

    const printReport = () => {
        const options = {
            filename: `Báo cáo thống kê.pdf`,
            html2canvas: { scale: 4 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf()
            .from(reportRef.current)
            .set(options)
            .save();
    };

    return (<>

        <Box
            sx={{
                padding: "20px",
                fontFamily: "Arial, sans-serif",
                backgroundColor: "white",
            }}
            ref={reportRef}
        >
            <Typography variant="h4" align="center" gutterBottom>
                {
                    month != null && month != '' ? 'BÁO CÁO THỐNG KÊ BÃI GỬI XE THEO THÁNG' :
                        'BÁO CÁO THỐNG KÊ BÃI GỬI XE THEO NĂM'
                }
            </Typography>
            <Typography variant="body1">
                <strong>Thời gian:</strong>
                {
                    month != null && month != '' ? ` Tháng ${month}, ${year}` : ` Năm ${year}`
                }
            </Typography>
            <Typography variant="body1">
                <strong>Tổng số xe gửi:</strong> {dataReport.reduce((sum, item) => sum + item.quantity, 0)}
            </Typography>
            <Typography variant="body1">
                <strong>Tổng doanh thu:</strong> {formatCurrency(totalRevenue)}
            </Typography>

            <TableContainer component={Paper} sx={{marginTop: "20px", backgroundColor: 'white'}}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{fontWeight: 'bold', color: 'black'}}>Loại Xe</TableCell>
                            <TableCell sx={{fontWeight: 'bold', color: 'black'}}>Số Lượng</TableCell>
                            <TableCell sx={{fontWeight: 'bold', color: 'black'}}>Doanh thu</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {dataReport.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell sx={{color: 'black'}}>{item.vehicleTypeName}</TableCell>
                                <TableCell sx={{color: 'black'}}>{item.quantity}</TableCell>
                                <TableCell sx={{color: 'black'}}>{formatCurrency(item.revenue)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Typography variant="h6" sx={{marginTop: "20px"}}>
                Phân Tích Doanh Thu
            </Typography>
            <List>
                {dataReport.map((item, index) => (
                    <ListItem>
                        <ListItemText
                            primary={
                                <>
                                    <Typography component="span" sx={{fontWeight: 'bold'}}>
                                        {item.vehicleTypeName}:
                                    </Typography> Chiếm {Number((item.revenue*100)/totalRevenue).toFixed(2)}% tổng doanh thu
                                </>
                            }
                        />
                    </ListItem>
                ))}

            </List>
        </Box>
        <Button onClick={printReport} variant="contained" sx={{ marginTop: '20px', marginLeft: 'auto', marginRight: '0', display: 'block'}}>
            Tải Báo Cáo PDF
        </Button>
    </>)
}