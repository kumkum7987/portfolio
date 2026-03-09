import ProjectCards from "./ProjectCards"


const Projects = ()=>{

    return(

        <div id="Projects" className="p-10 md:p-24 text-white">
            <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>

            <div className="py-12 px-8 flex flex-wrap gap-5">

                <ProjectCards
                 title="Background Changer"
                 main="A simple and interactive web application that allows users to change the background color dynamically with a single click. Built using React and Tailwind CSS, the project demonstrates the use of React state management and responsive UI design."
                 demoLink="https://github.com/kumkum7987/background-changer" />
                <ProjectCards 
                title="Currency Converter" 
                main="A responsive currency converter web application that allows users to convert values between different currencies in real time. Built using React and Tailwind CSS, the project focuses on API integration, component-based architecture, and clean UI design." 
                demoLink="https://github.com/kumkum7987/currency-converter"/>
                <ProjectCards 
                title="Todo"
                main="A task management web application that allows users to add, edit, and delete daily tasks. Built with React and Tailwind CSS, this project demonstrates React state management, component reusability, and interactive user interface development." 
                demoLink="https://github.com/kumkum7987/todo-react-app"/>
                <ProjectCards
                title="Password Generator"
                main="Built a Password Generator web application using React.js that creates secure random passwords with customizable length and character options, including uppercase, lowercase, numbers, and symbols, with a copy-to-clipboard feature."
                demoLink="https://github.com/kumkum7987/tic-tac-toe-java"/>
                <ProjectCards 
                title="Pizza Billing System" 
                main="A console-based application developed using Java that generates pizza bills based on user selections. The system calculates the total cost and displays a formatted bill while demonstrating object-oriented programming concepts and logical problem-solving."
                demoLink="https://github.com/kumkum7987/pizzaiBillingSystem" />
                <ProjectCards
                title="Tic Tac Toe" 
                main="A console-based Tic Tac Toe game developed using Java that allows two players to play interactively. The project demonstrates control structures, game logic implementation, and the application of object-oriented programming concepts." 
                demoLink="https://github.com/kumkum7987/tic-tac-toe-java"/>

            </div>

        </div>

    )

}
export default Projects;