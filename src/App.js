
import './App.css';
import LoginAndRegisterLayout from "./Layout/LoginAndRegisterLayout/LoginAndRegisterLayout";
import Login from "./Pages/Login/Login";
import LoginLayout from "./Layout/LoginLayout/LoginLayout";
import Staff from "./Pages/Staff/Staff";
import CustomerHome from "./Pages/CustomerHome/CustomerHome";
import {Chip} from "@mui/material";
import LoginAdminLayout from "./Layout/LoginAdminLayout/LoginAdminLayout";
import UserManagement from "./Pages/UserManagement/UserManagement";

function App() {
  return (<>
      <LoginAndRegisterLayout
          title="Đăng Nhập"
      >
          <Login></Login>
      </LoginAndRegisterLayout>
      {/*<LoginLayout*/}
      {/*    title="Quản lý xe vào ra"*/}
      {/*>*/}
      {/*      <Staff></Staff>*/}
      {/*</LoginLayout>*/}
    {/*<LoginLayout*/}
    {/*    title="Trang Chủ"*/}
    {/*>*/}
    {/*  <CustomerHome></CustomerHome>*/}
    {/*</LoginLayout>*/}
    {/*<LoginAdminLayout*/}
    {/*  title={'Quản lý tài khoản'}*/}
    {/*>*/}
    {/*  <UserManagement></UserManagement>*/}
    {/*</LoginAdminLayout>*/}
  </> );


}

export default App;
