import { Suspense, useState } from 'react';
import './App.css';
import AvailablePlayer from './components/AvailablePlayer/AvailablePlayer';
import Navbar from './components/Navbar/Navbar';
import SelectedPlayer from './components/SelectedPlayer/SelectedPlayer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const fetchPlayers = async () => {
    const res = await fetch('/players.json');
    return res.json();
};
const playersPromise = fetchPlayers();

function App() {
    const [toggle, setToggle] = useState(true);
    const [availableBlance, setAvailableBlace] = useState(10000000);
    const [purchashedPlayers, setPurchasedPlayers] = useState([]);

    const removePlayer = (p) => {
        const filteredData = purchashedPlayers.filter(
            (ply) => ply.player_name !== p.player_name
        );
        setPurchasedPlayers(filteredData);
        setAvailableBlace(
            availableBlance +
                parseInt(
                    p.price
                        .split('BDT')
                        .join('')
                        .split(',')
                        .join('')
                        .split('USD')
                        .join('')
                )
        );
    };

    return (
        <>
            <Navbar availableBlance={availableBlance}></Navbar>

            <div className="max-w-[1230px] mx-auto flex justify-between items-center">
                <h1 className="text-3xl font-bold">
                    {toggle === true
                        ? 'Available Players'
                        : `Selected Player (${purchashedPlayers.length}/6)`}
                </h1>
                <div className="flex">
                    <button
                        onClick={() => setToggle(true)}
                        className={`px-5 py-3 border-1 border-gray-300 border-r-0 rounded-l-2xl ${
                            toggle === true ? 'bg-[#E7FE29] font-bold' : ''
                        }`}>
                        Available
                    </button>
                    <button
                        onClick={() => setToggle(false)}
                        className={`px-5 py-3 border-1 border-gray-300 border-l-0 rounded-r-2xl ${
                            toggle === false ? 'bg-[#E7FE29] font-bold' : ''
                        }`}>
                        Selected <span>({purchashedPlayers.length})</span>
                    </button>
                </div>
            </div>

            {toggle === true ? (
                <Suspense
                    fallback={
                        <div className="max-w-[1230px] mx-auto text-center">
                            <span className="loading loading-spinner loading-xl "></span>
                        </div>
                    }>
                    <AvailablePlayer
                        purchashedPlayers={purchashedPlayers}
                        setPurchasedPlayers={setPurchasedPlayers}
                        availableBlance={availableBlance}
                        setAvailableBlace={setAvailableBlace}
                        playersPromise={playersPromise}></AvailablePlayer>
                </Suspense>
            ) : (
                <SelectedPlayer
                    removePlayer={removePlayer}
                    purchashedPlayers={purchashedPlayers}></SelectedPlayer>
            )}
            <ToastContainer />
        </>
    );
}

export default App;
