import {Box, Button, Chip, Typography} from "@mui/material";
import Grid from "@mui/material/Grid2";
import React from "react";
import {TransactionType} from "../../../../constants/TransactionType";
import {TransactionStatus} from "../../../../constants/TransactionStatus";
import {
    formatCurrency,
    formatTransactionTime,
    getTransactionStatus,
    getTransactionTypeLabel
} from "../../../../constants/format";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

export default function TransactionHistoryInfomation({data}) {
    const chipColor = ['success', 'error', 'warning'];

    return (<>
        <Box
            sx={{
                backgroundColor: 'white',
                borderRadius: '10px',
                padding: '10px',
                width: '60%',
                minWidth: '585px',
            }}
        >
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Loại giao dịch
                    </Typography>
                </Grid>
                <Grid size={7}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {getTransactionTypeLabel(data.transactionType)}
                    </Typography>
                </Grid>
                <Grid size={2}
                      sx={{textAlign: 'center'}}>
                    <Chip label={getTransactionStatus(data.status)} color={chipColor[data.status]}/>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Thời gian giao dịch
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {formatTransactionTime(data.transactionTime)}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Số tiền giao dịch
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{display: 'flex', alignItems: "center",}}>
                        : {data.transactionType == 0 ? <AddIcon color={chipColor[0]}/> : <RemoveIcon color={chipColor[1]}/>}
                        {formatCurrency(data.amount)}
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Số dư
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : {formatCurrency(data.remainingAmount)}
                    </Typography>
                </Grid>
            </Grid>
        </Box>
    </>)
}