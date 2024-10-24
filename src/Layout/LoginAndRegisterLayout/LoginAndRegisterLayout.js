import './LoginAndRegisterLayout.css';
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";


function LoginAndRegisterLayout({title, children}) {
    return (<>
        <Header
            title={title}
        />
        <div class="las-main-container">
            <div class="las-main-background">
                <img class="las-main-mid-logo" src={`${process.env.PUBLIC_URL}/logo.png`} alt="logo"/>
                <div class="las-main-formBox">
                    {children}
                </div>
            </div>
        </div>
        <Footer />
    </>);
}

export default LoginAndRegisterLayout
