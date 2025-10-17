import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
// import Index from './components/Index';
// import TodoList from './components/TodoList';
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './pages/Navbar';
import Contact from './pages/Contact';
import Displaycal from './pages/Displaycal';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="displaycal" element={<Displaycal />} />
        </Routes>
      </BrowserRouter>
      {/* <header className="App-header"> */}
      {/* <Index /> */}
      {/* <TodoList /> */}
      {/* </header> */}
      <Footer />
    </div>
  );
}

export default App;
