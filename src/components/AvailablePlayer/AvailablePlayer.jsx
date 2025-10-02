import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

const AvailablePlayer = ({
    playersPromise,
    setAvailableBlace,
    availableBlance,
    purchashedPlayers,
    setPurchasedPlayers,
}) => {
    const playerData = use(playersPromise);
    // console.log(playerData);
    return (
        <div className="grid grid-cols-3 gap-5 max-w-[1230px] mx-auto mt-8">
            {playerData.map((player) => (
                <PlayerCard
                    purchashedPlayers={purchashedPlayers}
                    setPurchasedPlayers={setPurchasedPlayers}
                    availableBlance={availableBlance}
                    setAvailableBlace={setAvailableBlace}
                    player={player}></PlayerCard>
            ))}
        </div>
    );
};

export default AvailablePlayer;
