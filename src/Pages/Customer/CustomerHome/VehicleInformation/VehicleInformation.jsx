import Grid from "@mui/material/Grid2";
import React from "react";
import {Box, Button, Chip, Typography} from "@mui/material";

export default function VehicleInformation(props) {
    return (<>
        <Box
              sx={{
                  backgroundColor: 'white',
                  borderRadius: '10px',
                  padding: '10px',
                  width: '49%',
                  minWidth: '585px',
              }}
        >
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Tên xe
                    </Typography>
                </Grid>
                <Grid size={7}>
                    <Typography variant="subtitle1" sx={{}}>
                        : Airblade
                    </Typography>
                </Grid>
                <Grid size={2}
                      sx={{textAlign: 'center'}}>
                    <Chip label="Trong bãi" color="success"/>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Loại xe
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : Hai chỗ
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Biển số xe
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : 90B500335
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={3} sx={{}}>
                    <Typography variant="subtitle1" sx={{}}>
                        Màu xe
                    </Typography>
                </Grid>
                <Grid size={9}>
                    <Typography variant="subtitle1" sx={{}}>
                        : Xanh xám đen
                    </Typography>
                </Grid>
            </Grid>
            <Grid container spacing={2} justifyContent={"space-between"}>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    // onClick={}
                    style={{backgroundColor: 'rgba(45,48,50,0.7)'}}
                    disabled
                >
                    Sửa thông tin xe
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    // onClick={}
                    style={{backgroundColor: 'rgba(45,48,50,0.7)'}}
                    disabled
                >
                    Xóa xe
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    // onClick={}
                >
                    Vé tháng
                </Button>
                <Button
                    variant="contained"
                    size="medium"
                    sx={{marginTop: '30px'}}
                    // onClick={}
                >
                    Thông tin chỗ đỗ
                </Button>
            </Grid>
        </Box>
    </>)
}