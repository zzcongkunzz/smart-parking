import React, {useState} from "react";
import {Box, Button, FormControl, InputLabel, MenuItem, Select, TextField} from "@mui/material";
import RenderReport from "./RenderReport/RenderReport";

export default function ReportManagement () {
    const [ reportType, setReportType] = useState("month"); // Default: Theo tháng
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedYear, setSelectedYear] = useState("");
    const [renderReport, setRenderReport] = useState(false)

    const handleReportTypeChange = (event) => {
        setReportType(event.target.value);
        // Reset các giá trị khi chuyển đổi loại bộ lọc
        setSelectedMonth("");
        setSelectedYear("");
        setRenderReport(false);
    };

    const handleMonthChange = (event) => {
        setSelectedMonth(event.target.value);
        setRenderReport(false);

    };

    const handleYearChange = (event) => {
        setSelectedYear(event.target.value);
        setRenderReport(false);
        
    };

    const handleRenderReport = (event) => {
        if(reportType === "month" && selectedMonth !== '' && selectedYear !== '') {
            setRenderReport(true);
        }

        if (reportType === "year" && selectedYear !== '') {
            setRenderReport(true);
        }
    }

    return (<>
        <Box sx={{ display: "flex", gap: 2, marginBottom: 2, justifyContent: "center" }}>
            {/* Select để chọn loại báo cáo */}
            <FormControl sx={{ minWidth: 200 }}>
                <InputLabel id="filter-type-label">Loại báo cáo</InputLabel>
                <Select
                    labelId="filter-type-label"
                    value={reportType}
                    onChange={handleReportTypeChange}
                    label="Loại báo cáo"
                    variant="filled"

                >
                    <MenuItem value="month">Theo tháng</MenuItem>
                    <MenuItem value="year">Theo năm</MenuItem>
                </Select>
            </FormControl>

            {/* Trường chọn tháng (chỉ hiển thị nếu chọn theo tháng) */}
            {reportType === "month" && (
                <FormControl sx={{ minWidth: 150 }}>
                    <InputLabel id="month-label">Tháng</InputLabel>
                    <Select
                        labelId="month-label"
                        value={selectedMonth}
                        onChange={handleMonthChange}
                        label="Tháng"
                        variant="filled"

                    >
                        {Array.from({ length: 12 }, (_, index) => (
                            <MenuItem key={index + 1} value={index + 1}>
                                Tháng {index + 1}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}

            {/* Trường chọn năm */}
            <TextField
                type="number"
                label="Năm"
                value={selectedYear}
                onChange={handleYearChange}
                inputProps={{ min: 2000, max: new Date().getFullYear() }}
                variant="filled"
                sx={{ minWidth: 150 }}
            />

            <Button
                variant="contained"
                color="primary"

                onClick={handleRenderReport}
                sx={{}}
            >
                Tạo báo cáo
            </Button>
        </Box>
        {renderReport &&
            <RenderReport
                month = {selectedMonth}
                year = {selectedYear}
            ></RenderReport>
        }

    </>)
}