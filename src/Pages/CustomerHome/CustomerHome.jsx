import {
    Box,
    Button, Chip, createTheme,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    ThemeProvider,
    Typography
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import React from "react";
import VehicleInformation from "../../Components/VehicleInformation/VehicleInformation";




export default function CustomerHome() {
    return (<>
            <Grid container spacing={3} size={12}
                  sx={{
                      width: '100%',
                  }}
            >
                <Grid container size={12}>
                        <VehicleInformation></VehicleInformation>
                    <Grid size={6}
                          sx={{
                              backgroundColor: 'white',
                              borderRadius: '10px',
                              padding: '10px',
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
                                <Chip label="Trong bãi" color="default" />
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
                            >
                                Sửa thông tin xe
                            </Button>
                            <Button
                                variant="contained"
                                size="medium"
                                sx={{marginTop: '30px'}}
                                // onClick={}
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
                                sx={{marginTop: '30px', backgroundColor: 'rgb(71,76,95)'}}
                                style={{backgroundColor: 'rgb(124,124,133)'}}
                                // onClick={}
                                disabled
                            >
                                Thông tin chỗ đỗ
                            </Button>
                        </Grid>
                    </Grid>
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