import './App.css';
import Discover from './components/Discover.jsx'
import BanList from './components/BanList.jsx'
import { useState, useEffect } from 'react';
import axios from 'axios';


const App = () => {
  const [banList, setBanList] = useState(new Set())
  const [totalCount, setTotalCount] = useState(0);
  useEffect(() => {
    const fetchCount = async () => {
      const response = await axios.get('https://pokeapi.co/api/v2/pokemon-species/?limit=1');
      setTotalCount(response.data.count);
    };
    fetchCount();
  }, []);
  return (
    <div className="App">
      <div className="layout-container">
        <Discover bans={{banList, setBanList}} count={totalCount}/>
        <BanList bans={{banList, setBanList}}/>
      </div>
    </div>
  )
}

export default App
