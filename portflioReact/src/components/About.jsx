import React from "react";
import { IoArrowForward } from "react-icons/io5";
import AboutImg from "../assets/image2.png";


const About= function(){
  
    return (
        <div id="About" className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center  bg-[#470260] shadow-xl
        mx-0 md:mx-20 bg-opacity-30 rounded-lg hover:shadow-purple-800 shadow-2xl p-12">
            <div>
                <h2 className="text-2xl md:text-4xl font-bold">About</h2>
                <div className="md:flex flex-wrap flex-col md:flex-row items-center">
                    <img className=""    src={AboutImg} alt="" />

                    <ul>
                        <div className="flex gap-3 py-4">
                            <IoArrowForward size={30} className="mt-1"/>

                            <span className="w-96">
                                <h1 className="text-xl md:text-2xl font-bold leading-normal">Frontend Developer</h1>
                                <p className="text-sm md:text-md leading-tight">
                                    Passionate about building responsive and user-friendly interfaces using HTML, CSS, JavaScript, and React. I enjoy creating clean designs and interactive web applications that provide a smooth user experience.                                </p>
                            </span>
                        </div>
                        <div className="flex gap-3 py-4">
                            <IoArrowForward size={30} className="mt-1"/>

                            <span className="w-96">
                                <h1 className="text-xl md:text-2xl font-bold leading-normal">Java Developer</h1>
                                <p className="text-sm md:text-md leading-tight">
                                I have experience working with Core Java and object-oriented programming concepts. I have built projects like an ATM Machine and Pizza Billing System that demonstrate problem solving, logical thinking, and understanding of Java fundamentals.                                </p>
                            </span>
                        </div>
                        <div className="flex gap-3 py-4">
                            <IoArrowForward size={30} className="mt-1"/>

                            <span className="w-96">
                                <h1 className="text-xl md:text-2xl font-bold leading-normal">Backend developer</h1>
                                <p className="text-sm md:text-md leading-tight">
                                Currently exploring backend development and server-side concepts. I am learning how web applications work behind the scenes and aim to build full-stack applications using modern technologies in the future.                                </p>
                            </span>
                        </div>
                    </ul>
                </div>
            </div>
        </div>
    )

}

export default About;