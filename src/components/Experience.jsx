import React from "react";
import { RiLayoutMasonryLine } from "react-icons/ri";

const Experience = () => {
    const timelineData = [
        {
            role: "Associate Degree in Computer Technology Major in Software Developer",
            company: "University of San Jose - Recoletos",
            year: "Expected Graduation: December 2026",
        },
        {
            role: "Rapid Application Development Trainee",
            company: "Alliance Software Inc.",
            year: " Aug 2025 - Dec 2025",

        },
          {
            role: "JP Morgan Chase & Co. Session Participant",
            company: "JP Morgan Chase & Co.",
            year: "Jul 2025 - Present",
        },
        {
            role: "Youth Empowerment Session Participant",
            company: "Synchrony",
            year: "May 2025 - Present",
        },
        {
            role: "Backend Development Bootcamp",
            company: "Passerelles Numeriques Summer Class",
            year: "May 2025",
        },
        {
            role: "Hello World!",
            company: "Write my first line of code!",
            year: "Aug 2024",
        },
    ]

    return(
        <div className="card rounded-3xl h-fit">
            <div className="flex items-center gap-2 mb-6">
                <RiLayoutMasonryLine className="text-lg"/>
                <h2 className="text-lg font-bold">Journey Experience</h2>
            </div>
            
            <div className="relative border-l border-[var(--border-color)] ml-4 space-y-8 pb-2">
                {timelineData.map((item, index) => (

                <div key={index} className="relative pl-8 group cursor-default">
                    
                    <div 
                        className={`absolute -left-[10px] top-1.5 w-4 h-4 rounded-full border-2 border-[var(--card-bg)] box-content transition-colors duration-300
                        ${index === 0 
                            ? 'bg-[var(--text-primary)]' 
                            : 'bg-[var(--border-color)] group-hover:bg-[var(--text-primary)]' 
                        }`}
                    ></div>
                    
                    <span className={`text-xs font-semibold mb-0.5 block transition-opacity duration-300 ${index === 0 ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>
                        {item.year}
                    </span>
                    <h3 className={`text-sm font-bold leading-tight mb-1 transition-colors duration-300 ${index === 0 ? 'text-[var(--text-primary)]' : 'group-hover:text-[var(--text-primary)]'}`}>
                        {item.role}
                    </h3>
                    <p className="text-xs opacity-70">
                        {item.company}
                    </p>
                </div>
                ))}
            </div>
        </div>
    );
}

export default Experience;