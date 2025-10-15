import logo from './logo.svg';
import './App.css';
import PlayersList from './components/PlayersList';
import players from './player';
import Navbar from './components/Navbar';
import Homepage from './components/Homepage';
import Footer from './components/Footer';



function App() {
  return (
    <div className="App">
      <Navbar/>
      <Homepage/>
      
     <PlayersList players={players} />
     <Footer/>
    </div>
  );
}

export default App;
