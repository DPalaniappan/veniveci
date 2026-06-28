import '../styles/BanList.css';
import { useState } from 'react';

const BanList = ({bans}) => {
    const { banList, setBanList } = bans;
    const removeBan = (att) => {
        setBanList((prevBans) => {
            const updatedBans = new Set(prevBans);
            updatedBans.delete(att);
            return updatedBans;
        });
    }
    return(
    <div className="sideBanList">
        <h2>Banned Traits</h2>
        <h4>Select an attribute in your list to ban it</h4>
        {[...(banList || [])].map((att)=> (
            <button key= {att} type="button" className="banned-buttons" onClick={() => removeBan(att)}>{att}</button>
        ))}
    </div>
    )
}

export default BanList;
