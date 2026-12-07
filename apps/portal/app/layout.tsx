import type {Metadata} from "next";
import "@fontsource-variable/vazirmatn";
import "./bootstrap.css";
import "./template.css";
import "./globals.css";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollTop from "../components/scroll-top";
export const metadata:Metadata={title:"KIAN PLAY | رسانه",description:"پورتال اختصاصی صوت و تصویر"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><body className="home-4"><Header/><main className="main">{children}</main><Footer/><ScrollTop/></body></html>}
