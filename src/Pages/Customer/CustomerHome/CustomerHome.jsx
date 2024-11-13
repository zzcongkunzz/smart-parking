import {Box, Button} from "@mui/material";
import Grid from "@mui/material/Grid2";
import React, {useEffect, useState} from "react";
import VehicleInformation from "./VehicleInformation/VehicleInformation";
import {useDispatch, useSelector} from "react-redux";
import {useVehicleGetQueryMutation} from "../../../Stores/Api/service";
import {useNavigate} from "react-router-dom";


export default function CustomerHome() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const UserId = useSelector((state) => state.storeReducer.user.id);

    const [totalPages, setTotalPages] = useState(1);
    const [vehicleQueryParameters, setVehicleQueryParameters] = useState({
        pageIndex: 1,
        pageSize: 100,
        includeProperties: 'VehicleType',
        filter: {
            UserId: UserId
        },
        orderBy: '',
        sortDirection: '',
    });

    const {
        pageIndex,
        pageSize,
        includeProperties,
        filter,
        orderBy,
        sortDirection,
    } = setVehicleQueryParameters;

    const [listVehicle, setListVehicle] = useState([]);

    // API
    const [vehicleGetQuery, vehicleGetQueryResult] = useVehicleGetQueryMutation();

    useEffect(() => {
        async function fetchVehicleGetQuery() {
            await vehicleGetQuery({
                parameters: vehicleQueryParameters
            }).unwrap()
                .then((originalPromiseResult) => {
                    // console.log("ListVehicle", originalPromiseResult);

                    setTotalPages(originalPromiseResult?.totalPages);
                    setListVehicle(originalPromiseResult?.items || [])
                })
                .catch((ex) => {

                })
        }

        fetchVehicleGetQuery();
    }, [])


    return (<>
        <Grid container spacing={3} size={12}
              sx={{
                  width: '100%',
              }}
        >
            <Grid container size={12} display="flex" justifyContent="center" alignItems="center" spacing={2}>
                {listVehicle.map((vehicle, index) => (
                    <VehicleInformation key={'vehicle' + index} data={vehicle}/>
                ))}
                {!!(listVehicle.length & 1) &&
                    <Box
                        sx={{
                            width: '49%',
                            minWidth: '585px',
                        }}
                    ></Box>
                }

            </Grid>

            <Grid container size={12}>
                <Button
                    variant="contained"
                    size="large"
                    // sx={{marginTop: '30px'}}
                    fullWidth
                    onClick={() => {
                        navigate(`/Vehicle/null`)
                    }}

                >
                    Thêm thông tin xe
                </Button>
            </Grid>
        </Grid>

    </>)
}