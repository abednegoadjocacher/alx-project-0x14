import Footer from "./Footer";
import Header from "./Header";
import { Children } from "react";


export default function Layout({ children }: { children: React.ReactNode }) {
    return(
        <>
            <Header />
            <main>
                {children}
            </main>
            <Footer />
        </>
    );
}