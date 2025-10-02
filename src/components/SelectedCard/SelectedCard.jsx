import React from 'react';
import frame from '../../assets/Frame.png';

const SelectedCard = ({ player, removePlayer }) => {
    const handleRemove = () => {
        removePlayer(player);
    };

    return (
        <div className=" flex justify-between items-center border-1 border-gray-200 p-4 rounded-xl mb-6">
            <div className="flex justify-between items-center gap-6">
                <img
                    className="w-15 h-15 object-cover object-top rounded-xl"
                    src={player.player_image}
                    alt=""
                />
                <div>
                    <h3 className="text-[24px] font-semibold">
                        {player.player_name}
                    </h3>
                    <p>{player.player_role}</p>
                </div>
            </div>
            <div onClick={handleRemove}>
                <img src={frame} alt="" />
            </div>
        </div>
    );
};

export default SelectedCard;
