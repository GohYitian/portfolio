import './App.css';
import { BrowserRouter as Router } from "react-router-dom";
import Home from './components/Home/index';
import Projects from './components/Projs/index';
import Experiences from './components/Exps/index';
import Layout from './components/Layout/index';

function App() {
  return (
    <div className="App">
      <Router>
        <Layout />
        <div className='contents'>
          <section id="home">
            <Home />
          </section>
          <section id="experiences">
            <Experiences />
          </section>
          <section id="projects">
            <Projects />
          </section>
     
        </div>
       
      </Router>
    </div>
  );
}

export default App;
