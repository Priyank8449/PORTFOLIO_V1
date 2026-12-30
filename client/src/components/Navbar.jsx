
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [darkSection, setDarkSection] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", id: "home" },
        { name: "About", id: "about" },
        { name: "Skills", id: "skills" },
        { name: "Projects", id: "projects" },
        { name: "Journey", id: "journey" },
        { name: "GitHub", id: "github" },

        { name: "Contact", id: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll(
                "[data-section]"
            );

            sections.forEach((section) => {
                const rect = section.getBoundingClientRect();

                if (rect.top <= 80 && rect.bottom > 80) {
                    setActiveSection(section.id);

                    setDarkSection(
                        section.dataset.theme === "dark"
                    );
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToSection = (id) => {
        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
            });

            setMenuOpen(false);
        }
    };

    return (
        <div
            className={`fixed top-0 left-0 z-50 w-full transition-colors duration-500 ${activeSection === "home"
                ? "bg-transparent text-dark"
                : darkSection
                    ? "bg-dark/95 text-cream"
                    : "bg-cream/95 text-dark"
                } backdrop-blur-md`}
        >

            <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 md:px-12">

                {/* Logo */}

                <button
                    onClick={() => scrollToSection("home")}
                    className="font-heading text-5xl font-bold italic cursor-pointer"
                >
                    P.
                </button>

                {/* Desktop Navigation */}

                <div className="hidden items-center gap-7 md:flex">

                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => scrollToSection(link.id)}
                            className="group relative cursor-pointer text-sm font-medium"
                        >
                            {link.name}

                            <span
                                className={`absolute -bottom-1 left-0 h-px bg-current transition-all duration-300 ${activeSection === link.id
                                    ? "w-full"
                                    : "w-0 group-hover:w-full"
                                    }`}
                            />
                        </button>
                    ))}

                </div>

                {/* Resume Button */}

                <a
                    href="/resume.pdf"
                    download
                    className={`hidden items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition-all duration-300 hover:scale-105 md:flex ${darkSection
                        ? "bg-cream text-dark"
                        : "bg-dark text-cream"
                        }`}
                >
                    Resume
                    <ArrowUpRight size={15} />
                </a>

                {/* Mobile Menu Button */}

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    className="md:hidden"
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>

            {/* Mobile Navigation */}

            {menuOpen && (
                <div
                    className={`flex flex-col gap-6 border-t border-current/10 px-8 py-8 md:hidden ${darkSection
                        ? "bg-dark text-cream"
                        : "bg-cream text-dark"
                        }`}
                >

                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => scrollToSection(link.id)}
                            className="text-left font-heading text-4xl"
                        >
                            {link.name}
                        </button>
                    ))}

                    <a
                        href="/resume.pdf"
                        download
                        className="flex items-center gap-2 text-sm"
                    >
                        Download Resume
                        <ArrowUpRight size={16} />
                    </a>

                </div>
            )}

        </div>
    );
}

export default Navbar;
