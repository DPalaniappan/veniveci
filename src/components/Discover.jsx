
import '../styles/Discover.css';
import { useState } from 'react';
import { CgPokemon } from "react-icons/cg";
import axios from 'axios';

const Discover = ({bans, count}) => {
    const { banList, setBanList } = bans;
    const [ pkdata, setPkdata ] = useState(null)
    const addToBanList = (attribute) => {
            setBanList((prevBans) => {
            const updatedBans = new Set(prevBans);
            updatedBans.add(attribute);
            return updatedBans;
        }
        )
    }
    const discoverPokemon = async () => {
    try{
    let validPokemon = false;
    let attempts = 0;
    const MAX_ATTEMPTS = 100;
    while(!validPokemon && attempts < MAX_ATTEMPTS){
    attempts++;
    const randomNumber = Math.floor(Math.random() * count) + 1;
    const pokeResponse = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomNumber}`);
    const pokeRaw = pokeResponse.data
    const attributes = [`Weight: ${(pokeRaw.weight / 10 * 2.20462).toFixed(0)} lbs` , `Height: ${(pokeRaw.height / 10 * 3.28084).toFixed(0)} ft`, `Type: ${pokeRaw.types[0].type.name}`,`Ability: ${pokeRaw.abilities[0].ability.name}`];
    if (attributes.some(attribute => banList.has(attribute))){
        console.log(`Skipped ${pokeRaw.name} (Banned trait detected)`);
        continue;
    }
    const pokeData = {
        name: pokeRaw.name,
        image: pokeRaw.sprites.front_default,
        weight: pokeRaw.weight,
        height: pokeRaw.height,
        att : attributes,
    };
    setPkdata(pokeData);
    validPokemon = true;
    }
    }catch (error) {
      console.error("Error fetching data:", error);
    }
  }
  
  return(
    <div className="page">
        <h1>Gotta Filter Them All!</h1>
        <h3>Filter out the traits of Pokemon that you don't like or want!</h3>
        <p><CgPokemon /><CgPokemon /><CgPokemon /><CgPokemon /><CgPokemon /><CgPokemon /></p>
        <br />
        <br />
        <div className="discover-container">
            
                {pkdata  && (
                    <div className="listing-container">
                        <h2>{pkdata.name.toUpperCase()}</h2>
                        <div className="button-container">
                            {pkdata.att.map((attribute, index) =>(
                                <button key={index} type="button" className="attribute-buttons" onClick={() => addToBanList(attribute)}>
                                        {attribute}
                                 </button>
                            ))}
                        
                        </div>
                        <img className="pokemon-image" src={pkdata.image} alt={pkdata.name} />
                    </div>
                )}
            
            <button className="discover-button" onClick={discoverPokemon}>Discover</button>
        </div>

    </div>
  )
}

export default Discover;

