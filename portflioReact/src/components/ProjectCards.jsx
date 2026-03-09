import projectImg from "../assets/image3.png"

const ProjectCards = ({title , main , demoLink } )=>{

    return (
        <div className=" md:pd-6 flex flex-col w-80  bg-[#470260] hover:shadow-purple-800 shadow-2xl inset-shadow-slate-900 rounded-2xl m-4">
            {/* <img className="p-4"   src={projectImg} alt="project image" /> */}
            <h3 className=" px-4 py-2 text-xl md:text-2xl font-bold leading-normal  bg-[#8b15ba] rounded-tl-2xl rounded-tr-2xl ">
                {title}
            </h3>
            <p className="md:mt-5 px-4 text-sm md:text-md leading-tight py-2 md:py-3">
                {main}
            </p> 
            <div className=" mt-2 p-2 md:p-4 flex gap-2 md:gap-4">
                <a href={demoLink} target="_blank" rel="noopener noreferrer">
                <button className="md:mt-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 md:mb-1
                duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#5d3d89]">
                 Source Code  </button>
                </a>
            </div>
        </div>
    )
}

export default ProjectCards;