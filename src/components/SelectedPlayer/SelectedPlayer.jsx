import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayer = ({ purchashedPlayers, removePlayer }) => {
    return (
        <div className="max-w-[1230px] mx-auto mt-8">
            {purchashedPlayers.map((player) => (
                <SelectedCard
                    removePlayer={removePlayer}
                    player={player}></SelectedCard>
            ))}
        </div>
    );
};

export default SelectedPlayer;
