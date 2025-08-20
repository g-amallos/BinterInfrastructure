"use client"
import { useState, useEffect } from "react";
import { useAuth } from "../Providers/AuthProvider"
import styles from '../main.module.css';
import QRCodesTableScreen from "./QRCodeScreen";
import UsersTableScreen from "./UserScreen";
import { Menu, X } from "lucide-react";

export default function MainPage() {
    const [selectedDBEntry, setSelectedDBEntry] = useState<string | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuWidth = 300; //pixels
    const maxMobileWidth = 1080; //pixels (originally 1080, tested for 700)
    const [isDesktop, setIsDesktop] = useState(window.innerWidth >= maxMobileWidth);
    const { logout, user } = useAuth();

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            const desktop = window.innerWidth >= maxMobileWidth;
            console.log("desktop", desktop,"isDesktop", isDesktop);

            // Removed the automated opening-closing of the menu on resize.
            if (desktop === true && isDesktop === false) {
                
                console.log(`min ${maxMobileWidth}`);
                //setIsMenuOpen(true);
            }
            if (desktop === false && isDesktop === true) 
            {
                console.log(`max ${maxMobileWidth}`);
                //setIsMenuOpen(false);
            }

            setIsDesktop(desktop);
        };

        // Set initial state
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isDesktop]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <div className={styles.mainContainer}>
            <div className={styles.topBar}>
                <div className="flex items-center h-full w-auto cursor-pointer"
                    onClick={toggleMenu}
                >
                    <div className="relative w-7 h-7">
                        <X size={30} className={`absolute top-0 left-0 transition-opacity duration-300 ease-in-out ${isMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}/>
                        <Menu size={30} className={`absolute top-0 left-0 transition-opacity duration-300 ease-in-out ${isMenuOpen ? "opacity-0 scale-90" : "opacity-100 scale-100"}`}/>
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <span className="font-bold" style={{ userSelect: "none" }}>BINTER MANAGEMENT APP</span>
                </div>
                <button className={styles.logoutStyle} onClick={logout}>
                    Logout
                </button>
            </div>

            <div
                className={styles.secondaryContainer}
                style={{
                    position: "relative",
                    height: "calc(100vh - 70px)",
                    overflow: "auto" // hidden?
                }}
            >
                
                <div
                    style={{
                        position: "fixed",
                        top: "70px",
                        pointerEvents: (!isDesktop && isMenuOpen) ? "auto" : "none", //
                        left: isMenuOpen ? `${menuWidth}px` : "0px",
                        opacity: (!isDesktop && isMenuOpen) ? "1" : "0",
                        right: 0,
                        bottom: 0,
                        backgroundColor: "rgba(0, 0, 0, 0.5)",
                        zIndex: 998,
                        transition: "all 0.3s ease-in-out"
                    }}
                    onClick={() => setIsMenuOpen(false)}
                />
                
                {/* Sidebar */}
                <div
                    className={styles.infoContainer}
                    style={{
                        position: "absolute",
                        width: `${menuWidth}px`,
                        top: "0" ,
                        left: isMenuOpen ? "0" : `-${menuWidth}px`,
                        height: "calc(100vh - 70px)",  // "100%"?
                        zIndex: isDesktop ? 1 : 999,
                        transition: "all 0.3s ease-in-out",
                        boxShadow: (!isDesktop && isMenuOpen) ? "2px 0 10px rgba(0,0,0,0.1)" : "none"
                    }}
                >
                    <div style={{ paddingTop: "2rem" }}>
                        <p className={styles.info}>First Name: {user?.firstName}</p>
                        <p className={styles.info}>Last Name: {user?.lastName}</p>
                        <p className={styles.info}>Email: {user?.email}</p>
                        <p className={styles.info}>Role: {user?.role}</p>
                    </div>
                    <div className={styles.dbInfo}>
                        <h1 className={styles.info} style={{ border: "none", color: "var(--foreground)", backgroundColor: "transparent" }}>Database Information</h1>
                        <button
                            className={styles.info}
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                setSelectedDBEntry("users");
                                if (!isDesktop) setIsMenuOpen(false);
                            }}
                        >
                            Users
                        </button>
                        <button
                            className={styles.info}
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                setSelectedDBEntry("qrcodes");
                                if (!isDesktop) setIsMenuOpen(false);
                            }}
                        >
                            QR Codes
                        </button>
                    </div>
                </div>
                        
                {/* Main Content */}
                <div
                    style={{
                        height: "100%",
                        backgroundColor: "var(--background1)",
                        overflowY: "auto",
                        width: "100%",
                        marginLeft: (isDesktop && isMenuOpen) ? `${menuWidth}px` : "0",
                        zIndex: 9,
                        transition: "all 0.3s ease-in-out"
                    }}
                >
                    {selectedDBEntry === "users" && <UsersTableScreen />}
                    {selectedDBEntry === "qrcodes" && <QRCodesTableScreen />}
                </div>
            </div>
        </div>
    )
}