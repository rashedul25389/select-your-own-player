import React, { useState } from 'react';
import userImg from '../../assets/user.png';
import flagImg from '../../assets/flag.png';
import { toast } from 'react-toastify';

const PlayerCard = ({
    player,
    setAvailableBlace,
    availableBlance,
    purchashedPlayers,
    setPurchasedPlayers,
}) => {
    const [isSelected, setIsSelected] = useState(false);

    const handleSelected = (playerData) => {
        const playerPrice = parseInt(
            playerData.price
                .split('BDT')
                .join('')
                .split(',')
                .join('')
                .split('USD')
                .join('')
        );
        if (availableBlance < playerPrice) {
            toast('Not Enough Coin!!');
            return;
        }
        if (purchashedPlayers.length === 6) {
            toast('6 Players Are Already Selected!!');
            return;
        }
        setIsSelected(true);
        setAvailableBlace(availableBlance - playerPrice);
        setPurchasedPlayers([...purchashedPlayers, playerData]);
        toast('Player purchased');
    };
    return (
        <div className="rounded-2xl bg-base-100 shadow-sm p-6 w-full">
            <figure>
                <img
                    className="rounded-2xl w-full h-[250px] object-cover object-top bg-[#D9D9D9]"
                    src={player.player_image}
                    alt="Shoes"
                />
            </figure>
            <div className="mt-6">
                <div className="flex items-center my-4">
                    <img src={userImg} alt="" />
                    <h2 className="text-xl font-semibold ml-4">
                        {player.player_name}
                    </h2>
                </div>
                <div className="border-b-1 border-gray-200 pb-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <img className="mr-3" src={flagImg} alt="" />
                        <p className="font-[400]">{player.player_country}</p>
                    </div>
                    <div>
                        <button className="btn">{player.player_role}</button>
                    </div>
                </div>
                <div className="font-bold flex justify-between items-center py-4">
                    <span>Rating</span>
                    <span>{player.rating}</span>
                </div>
                <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold">
                        {player.batting_style}
                    </span>
                    <span>{player.bowling_style}</span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                    <span>Price: {player.price}</span>
                    <button
                        disabled={isSelected}
                        onClick={() => {
                            handleSelected(player);
                        }}
                        className="btn bg-white">
                        {isSelected === true ? 'Selected' : 'ChoosePlayer'}
                    </button>
                </div>
            </div>
        </div>
    );
};
export default PlayerCard;
