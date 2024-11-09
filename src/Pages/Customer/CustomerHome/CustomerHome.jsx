import {Button, Chip, Typography} from "@mui/material";
import Grid from "@mui/material/Grid2";
import React from "react";
import VehicleInformation from "./VehicleInformation/VehicleInformation";


export default function CustomerHome() {
    return (<>
        <Grid container spacing={3} size={12}
              sx={{
                  width: '100%',
              }}
        >
            <Grid container size={12} display="flex" justifyContent="center" alignItems="center" spacing={2} >
                <VehicleInformation></VehicleInformation>
                <VehicleInformation></VehicleInformation>
                {/*<VehicleInformation></VehicleInformation>*/}
                {/*<VehicleInformation></VehicleInformation>*/}

            </Grid>

            <Grid container size={12}>
                <Button
                    variant="contained"
                    size="large"
                    // sx={{marginTop: '30px'}}
                    fullWidth
                    // onClick={}
                >
                    Thêm thông tin xe
                </Button>
            </Grid>
        </Grid>

    </>)
}