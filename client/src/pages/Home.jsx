
import Preloader from "../components/PreLoader";
import Navbar from "../components/Navbar";

import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import { useLocation } from "react-router-dom";
import useSmoothScroll from "../hooks/useSmoothScroll";
import { useCallback, useEffect, useState } from "react";
import Journey from "../sections/Journey";
import GitHub from "../sections/GitHub";
import LeetCode from "../sections/LeetCode";
import Achievements from "../sections/Achievements";
import Footer from "../components/Footer";
import Contact from "../sections/Contact";
function Home() {
    const [loading, setLoading] = useState(true);

    useSmoothScroll();

    const handleLoadingComplete = useCallback(() => {
        setLoading(false);
    }, []);

    useEffect(() => {
        document.body.style.overflow = loading ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [loading]);

    const { hash } = useLocation();

    useEffect(() => {
        if (!loading && hash) {
            const section = document.getElementById(
                hash.substring(1)
            );

            section?.scrollIntoView({
                behavior: "smooth",
            });
        }
    }, [hash, loading]);

    return (
        <div>

            {loading && (
                <Preloader onComplete={handleLoadingComplete} />
            )}

            <Navbar />

            {/* Home Section */}

            <Hero loading={loading} />

            {/* About Section */}

            <About />

            {/* skills section  */}

            <Skills />

            {/* Projects Section */}
            <Projects />



            {/* Journey Section */}

            <Journey />
            {/* Github Section */}
            <GitHub/>
            {/* Leetcode Section */}

            <LeetCode/>
           
            {/* Leetcode Section */}
            <Achievements />

            {/* Contact Section */}

            <Contact/>

            {/* Contact Section */}

            <Footer/>

        </div>
    );
}

export default Home;
