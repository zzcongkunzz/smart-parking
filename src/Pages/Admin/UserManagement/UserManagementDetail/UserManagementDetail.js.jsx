import {Box, IconButton, List, ListItem, ListItemButton, ListItemText} from "@mui/material";
import {useDispatch} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import {current} from "@reduxjs/toolkit";
import {useEffect} from "react";
import {useAddUserMutation, useGetUserMutation, useUpdateUserMutation} from "../../../../Stores/Api/service";
import {storeSlice} from "../../../../Stores/Reducer";

export default function UserManagementDetail() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const UserId = queryParams.get('userId');

    // API
    const [getUser, getUserResult] = useGetUserMutation();

    useEffect(() => {
        async function fetchUser() {

                await getUser({
                    id: UserId,
                }).unwrap()
                    .then((originalPromiseResult) => {
                        console.log(originalPromiseResult);
                        if(originalPromiseResult != null){
                            console.log(originalPromiseResult);
                            dispatch(storeSlice.actions.userSelected(originalPromiseResult));

                        }

                    })
                    .catch((ex) => {

                    })

        }

        fetchUser();

    }, []);

    return (<>
        <List
            style={{
                color: 'white',
            }}
        >
            <ListItemButton
                onClick={() => {navigate(`${location.pathname}/vehicleAndMonthlyTicketManagement${location.search}`)}}
            >
                <ListItemText primary="Quản lý xe và vé tháng của người dùng" />
            </ListItemButton>
            <ListItemButton
                onClick={() => {navigate(`${location.pathname}/transactionHistoryManagement${location.search}`)}}

            >
                <ListItemText primary="Quản lý lịch sử giao dịch của người dùng" />
            </ListItemButton>
        </List>
    </>)
}