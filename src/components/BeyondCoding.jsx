import React from "react";
import { FaRegBookmark } from "react-icons/fa";

const BeyondCoding = () => {
    return(
        <div className="card rounded-3xl h-auto">
            <div className="flex items-center gap-2 mb-4">
                <FaRegBookmark size={24} />
                <h2 className="text-lg font-bold">Beyond Coding</h2>
            </div>
            <div className="space-y-4 text-sm leading-tight">
                <p>In my free time, I enjoy playing the guitar and singing. Basketball is my favorite sport, and I am also a DAMA Grandmaster.</p>
<p>I'm interested in exploring tools like Termux and learning more about them.</p>
              
              
            </div>
        </div>
    );
}

export default BeyondCoding;