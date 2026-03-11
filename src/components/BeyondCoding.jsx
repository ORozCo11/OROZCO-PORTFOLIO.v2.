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
                <p>I love playing guitar, my hobby is singing, my favorate sport is basketball and I am a DAMA grandsmaster.</p>
                <p>Curious about termux.</p>
              
              
            </div>
        </div>
    );
}

export default BeyondCoding;