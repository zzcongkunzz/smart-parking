import React, {useEffect, useState} from "react";
import Grid from "@mui/material/Grid2";
import VehicleInformation from "../CustomerHome/VehicleInformation/VehicleInformation";
import {Button} from "@mui/material";
import TransactionHistoryInfomation from "./TransactionHistoryInfomation/TransactionHistoryInfomation";
import {useGetUserMutation, useTransactionHistoryGetQueryMutation} from "../../../Stores/Api/service";
import {useSelector} from "react-redux";

export default function TransactionHistory (){

    const UserId = useSelector((state) => state.storeReducer.user.id);

    const [totalPages, setTotalPages] = useState(1);
    const [transactionHistoryQueryParameters, setTransactionHistoryQueryParameters] = useState({
        pageIndex: 1,
        pageSize: 4,
        includeProperties: '',
        filter: {
            UserId: UserId
        },
        orderBy: 'TransactionTime',
        sortDirection: 'DESC',
    });

    const {
        pageIndex,
        pageSize,
        includeProperties,
        filter,
        orderBy,
        sortDirection,
    } = transactionHistoryQueryParameters;

    const [listTransactionHistory, setListTransactionHistory] = useState([]);

    // API
    const [transactionHistoryGetQuery, transactionHistoryGetQueryResult] = useTransactionHistoryGetQueryMutation();

    useEffect(() => {
        async function fetchTransactionHistoryGetQuery() {
                await transactionHistoryGetQuery({
                    parameters: transactionHistoryQueryParameters
                }).unwrap()
                    .then((originalPromiseResult) => {
                        console.log(originalPromiseResult);

                        setTotalPages(originalPromiseResult?.totalPages);
                        setListTransactionHistory([
                            ...listTransactionHistory,
                            ...(originalPromiseResult?.items || [])
                        ])
                    })
                    .catch((ex) => {

                    })
        }
        fetchTransactionHistoryGetQuery();
    }, [pageIndex])

    return (<>
        <Grid container spacing={3} size={12}
              sx={{
                  width: '100%',
              }}
        >
            <Grid container size={12} display="flex" justifyContent="center" alignItems="center" spacing={2} >
                {listTransactionHistory.map((transactionHistory, index) => (
                        <TransactionHistoryInfomation key={'transactionHistory' + index} data={transactionHistory} />
                ))}

            </Grid>

            <Grid container size={12}>
                <Button
                    variant="contained"
                    size="large"
                    // sx={{marginTop: '30px'}}
                    fullWidth
                    onClick={() => setTransactionHistoryQueryParameters({
                        ...transactionHistoryQueryParameters,
                        pageIndex: transactionHistoryQueryParameters.pageIndex + 1
                    })}
                    disabled={pageIndex >= totalPages}
                >
                    Xem thêm
                </Button>
            </Grid>
        </Grid>

    </>)
}