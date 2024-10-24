import './Staff.css'
import React, {useEffect, useRef, useState} from "react";
import {
    Box,
    Button,
    createTheme,
    FormControl,
    InputLabel,
    MenuItem,
    Select, TextField,
    ThemeProvider,
    Typography
} from "@mui/material";
import Grid from '@mui/material/Grid2';

export default function Staff() {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [imageURL, setImageURL] = useState('');

    useEffect(() => {
        // Yêu cầu truy cập vào camera
        navigator.mediaDevices
            .getUserMedia({video: true}) // Có thể thêm audio: true nếu muốn bật cả âm thanh
            .then((stream) => {
                // Gắn stream video vào thẻ video
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch((err) => {
                console.error('Lỗi khi bật camera:', err);
            });

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                let stream = videoRef.current.srcObject;
                let tracks = stream.getTracks();

                tracks.forEach((track) => track.stop());
            }
        };
    }, []);


    const captureImage = () => {
        const canvas = canvasRef.current;
        const video = videoRef.current;

        // Kiểm tra xem video có tồn tại không
        if (!video || !video.videoWidth || !video.videoHeight) {
            console.error('Video is not ready yet.');
            return; // Thoát hàm nếu video chưa sẵn sàng
        }

        console.log("video height", video.videoHeight);

        // Cài đặt kích thước canvas bằng kích thước video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Vẽ video lên canvas
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Tạo đường dẫn ảnh từ canvas
        canvas.toBlob((blob) => {
            if (blob) {
                const url = URL.createObjectURL(blob);
                setImageURL(url); // Cập nhật đường dẫn ảnh để hiển thị
            }
        }, 'image/png');
    };

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    return (<>
            <Grid container spacing={3} size={12}
                  sx={{
                      width: '100%',
                      background: 'rgba(46, 51, 73, 1)',
                      minHeight: '90vh',
                      padding: '10px',
                  }}
            >
                {/*Video camera và bộ button xử lý*/}
                <Grid container size={12}>
                    <Grid size={5}>
                        <Typography variant="h5" align={"center"} color={"White"}>
                            Camera
                        </Typography>
                        <Box
                            component="video"
                            sx={{width: '100%'}}
                            ref={videoRef}
                            autoPlay
                            borderRadius={2}
                        />
                    </Grid>
                    <Grid size={5}>
                        <Typography variant="h5" align={"center"} color={"White"}>
                            Ảnh
                        </Typography>
                        <Box
                            component="canvas"
                            sx={{
                                width: '100%',
                                display: imageURL == '' ? 'none' : 'block',
                            }}
                            ref={canvasRef}
                            borderRadius={2}
                        />
                        <img
                            src={`${process.env.PUBLIC_URL}/captured-image.png`}
                            alt="Captured"
                            style={{
                                width: '100%',
                                borderRadius: '8px',
                                backgroundColor: 'gray',
                                display: !imageURL == '' ? 'none' : 'block',
                            }}
                        />
                    </Grid>
                    <Grid size={2} sx={{marginTop: '30px'}}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            size="large"
                            onClick={captureImage}
                        >
                            chụp ảnh
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            size="large"
                            sx={{marginTop: '30px'}}
                            // onClick={}
                        >
                            Xe vào
                        </Button>

                        <Button
                            variant="contained"
                            fullWidth
                            size="large"
                            sx={{marginTop: '30px'}}
                            // onClick={}
                        >
                            Xe ra
                        </Button>
                    </Grid>
                </Grid>

                {/*phát hiện biển số xe và lấy dữ liệu xe*/}
                <Grid container size={12}>
                    <Grid size={5}>
                        <FormControl fullWidth >
                            <InputLabel id="demo-simple-select-label">Loại xe</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label="Age"
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>Xe máy</MenuItem>
                                <MenuItem value={20}>Ô tô</MenuItem>
                                <MenuItem value={30}>Tàu thủy</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={5}>
                        <TextField
                            label="Biển số xe"
                            variant="outlined"
                            fullWidth
                        />
                    </Grid>

                </Grid>
            </Grid>
    </>)
}