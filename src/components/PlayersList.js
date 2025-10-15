import React from 'react';
import Player from './Player';

const PlayersList = ({players}) => {
    return (
        

        <div className='playerscontainer' >
            {players.map((el) => (
        <Player el={el}/> ))}
        </div>
    );
}

export default PlayersList;
