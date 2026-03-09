
import About from './components/About';
import Home from './components/Home';
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Footer from './components/Footer';

function App() {

  return (
    <>
    <div className='bg-[#14011b] h-auto w-full overflow-hidden'>
        <Navbar/>
        <Home/>
        <About/>
        <Projects/>
        <Footer/>
    </div>
    </>
  )
}

export default App;
