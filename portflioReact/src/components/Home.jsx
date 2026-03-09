import React from "react";
import avtarImage from "../assets/image1.png"
import TextChanger from "../TextChanger";

const Home = ()=>{
    return (
       <div className="text-white flex w-fit justify-between items-start p-10 md:p-20">
            <div className="md:w-2/4 md:pt-10">
                <h1 className="text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter">
                    <TextChanger/>
                </h1>
                <p className="text-sm md:text-2xl tracking-tight">
                  Passionate Frontend Developer with a strong foundation in HTML, CSS, JavaScript, and React. I enjoy creating responsive and visually appealing web applications while continuously learning new technologies to improve my development skills.                </p>
                <button className="m-3 mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duraton-300 hover:scale-105 font-bold rounded-3xl bg-[#470260]">
                    <a href="#Footer">Contact Me</a>
                </button>
                <button className="m-3 mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duraton-300 hover:scale-105 font-bold rounded-3xl bg-[#470260]">
                    <a href="../assets/Kumkum_resume.pdf" download >Download Resume</a>
                </button>
            </div>
                <div>
                    <img className=""  src={avtarImage} alt="" />
                </div>

       </div> 
    )
}
export default Home;