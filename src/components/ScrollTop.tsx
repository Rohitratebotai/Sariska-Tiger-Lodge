import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop: React.FC = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth", // you can change to "auto" for instant jump
        });
    }, [pathname]);

    return null; // This component doesn’t render anything visible
};

export default ScrollToTop;
