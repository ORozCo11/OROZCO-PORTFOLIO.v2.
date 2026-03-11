import React from "react";
import { FaRegAddressCard } from "react-icons/fa";

const About = () => {
    return(
        <div className="card rounded-3xl h-full">
            
            <div className="flex items-center gap-2 mb-4">
                <FaRegAddressCard size={24} />
                
                
                <h2 className="text-lg font-bold">About Me</h2>
            </div>

           
            <div className="flex flex-col gap-4 leading-relaxed text-sm md:text-base">
                <p>
                    Hi, I'm 
                    <span className="font-semibold mx-1" style={{ color: 'var(--text-primary)' }}>
                        John Paul Orozo
                    </span> 
                    Motivated student pursuing an Associate in Computer Technology with a major in Software Development at the University of San Jose–Recoletos. Eager to apply foundational knowledge in software development to real-world projects and practical solutions. Known for adaptability, collaboration, and a strong commitment to continuous learning. Seeking an entry-level software development opportunity to contribute technical knowledge, problem-solving abilities, and a passion for building impactful software.
                    </p>
                <p className="font-semibold mx-1" style={{ color: 'var(--text-primary)' }}>
                    Let's work together !
                </p>
            </div>
        </div>
    );
}

export default About;