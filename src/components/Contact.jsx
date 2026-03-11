import React from "react";
import { FaUserFriends, FaPaperPlane,
    FaLightbulb, FaLinkedin, FaGithub,
    FaInstagram, FaExternalLinkAlt, FaEnvelope,
    FaCalendarAlt, FaDownload,
    FaFacebook
 } from "react-icons/fa";

 const Contact = () => {

    const memberships = [
        {
            name: "Member, PNPh Science, Technology and Innovation",
            link: "https://www.facebook.com/PNPhilippines",  
        },
        {
            name: "Member, USJR SPICE - Programming Organization",
            link: "https://www.facebook.com/usjrssc.scs", 
        },
        {
            name: "Scholar, Passerelles Numériques Philippines",
            link: "https://www.facebook.com/PNPhilippines",
        }
    ]

    return (
        <div className="footer-grid rounded-3xl">
            
            <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <FaUserFriends className="text-lg"/>
                    <h3 className="font-bold">Community</h3>
                </div>
                <div className="space-y-3">
                    {memberships.map((membership, index) => (
                        <a
                        key={index}
                        href={membership.link}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:border-[var(--text-secondary)] transition-all cursor-pointer group"
                        >
                            <span className="text-xs font-semibold">{membership.name}</span>
                            <FaExternalLinkAlt className="text-[10px] opacity-50 group-hover:opacity-100"/>
                        </a>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <FaPaperPlane className="text-lg"/>
                    <h3 className="font-bold">Social Links</h3>
                </div>
                <div className="space-y-3">
                    <a href="https://www.linkedin.com/in/johnpaul-orozco/" className="flex items-center gap-3 p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:border-[var(--text-secondary)] transition-colors">
                        <FaLinkedin className="text-xl text-blue-600"/>
                        <span className="text-sm font-semibold">LinkedIn</span>
                    </a>
                    <a href="https://github.com/ORozCo11" className="flex items-center gap-3 p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:border-[var(--text-secondary)] transition-colors">
                        <FaGithub className="text-xl text-blue-600"/>
                        <span className="text-sm font-semibold">GitHub</span>
                    </a>
                    <a href="https://www.facebook.com/john.paul.c.orozco" className="flex items-center gap-3 p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:border-[var(--text-secondary)] transition-colors">
                        <FaFacebook className="text-xl text-blue-600"/>
                        <span className="text-sm font-semibold">Facebook</span>
                    </a>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <FaLightbulb className="text-lg"/>
                    <h3 className="font-bold">Daily Verse</h3>
                </div>
                <div className="p-4 border border-[var(--border-color)] rounded-xl flex-1 flex flex-col justify-center bg-[var(--bg-color)] h-50">
                    <p className="text-sm italic leading-relaxed mb-2 opacity-80">
                        "Trust in the Lord with all your heart and lean not on your own understanding . In all your ways acknowledge Him, and He will make your path straight".
                    </p>
                    <p className="text-xs font-bold text-right">
                         - Proverbs 3:5-6
                    </p>
                </div>
            </div>

            <div className="space-y-3 pt-8 md:pt-0">
                
                <a
                href="mailto:johnpaulorozco945@gmail.com?subject=Project Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:shadow-sm transition-all text-left">
                    <div className="p-2 bg-[var(--card-bg)] rounded-lg border border-[var(--border-color)]">
                        <FaEnvelope className="text-xl"/>
                    </div>
                    <div>
                        <p className="text-xs font-bold">Email</p>
                        <p className="text-xs opacity-70 break-all">johnpaulorozco945@gmail.com</p>
                    </div>
                </a>

                <a 
                href="https://calendly.com/johnpaulorozco945"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-start gap-4 p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:border-[var(--text-secondary)] transition-all text-left">
                    <div className="p-2 bg-[var(--card-bg)] rounded-lg border border-[var(--border-color)]">
                        <FaCalendarAlt className="text-xl"/> 
                    </div>
                    <div>
                        <p className="text-xs font-bold">Let's Talk</p>
                        <p className="text-xs opacity-70">Schedule a Call</p>
                    </div>
                </a>

                <a 
                href="/OROZCO-WITH-POSITION.pdf"
                download="OROZCO-WITH-POSITION.pdf"
                className="w-full flex items-start gap-4 p-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl hover:border-[var(--text-secondary)] transition-all text-left cursor-pointer"
                >
                    <div className="p-2 bg-[var(--card-bg)] rounded-lg border border-[var(--border-color)]">
                        <FaDownload/>
                    </div>
                    <div>
                        <p className="text-xs font-bold">Download CV</p>
                        <p className="text-xs opacity-70">Resume</p>
                    </div>
                </a>
            </div>
        </div>
    );
 };

 export default Contact;