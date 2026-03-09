import { useState , useEffect } from "react";

const TextChanger = ()=>{

    const text = ["Hi , I'm Kumkum" , "Hi , I'm Kumkum" , "Hi , I'm Kumkum"];
    const [currentText , setCurrentText] = useState("");
    const [value , setValue] = useState(0);
    const [isForward , setIsForward] = useState(true);
    const [index , setIndex] = useState(0);

    useEffect(()=>{

        const intervalId = setInterval(()=>{
                setCurrentText(text[index].substring(0 , value));
                if(isForward){
                    setValue((prev) => prev + 1);
                }else{
                    setValue((prev) => prev - 1);
                }

                if(value > text[index].length+10){
                    setIsForward(false);
                }
                if(value < 2.1){
                    setIsForward(true);
                    setIndex((prev)=> (prev + 1) % text.length);
                }
        }, 50);
         return ()=> clearInterval(intervalId);

    } , [ value , isForward , index , text ]);


    return(
        <div className="transition ease duration-300">
            {currentText}
        </div>
    )
}

export default TextChanger;