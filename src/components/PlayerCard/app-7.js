import React, { Suspense, use, useState } from 'react';
import './App.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import vectorleft from './assets/vector1.png';
import vectorRight from './assets/vector2.png';
import Container from './components/container';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const fetchTickets = async () => {
    const res = await fetch('./data.json');
    return res.json();
};
const ticketsPromise = fetchTickets();

function App() {
    const ticketsData = use(ticketsPromise);

    const [tickets, setTickets] = useState(ticketsData);
    const [inProgress, setInProgress] = useState([]);
    const [resolved, setResolved] = useState([]);

    const handleCardClick = (ticket) => {
        if (!inProgress.find((tick) => tick.id === ticket.id)) {
            setInProgress([...inProgress, ticket]);
            toast(
                `Customer ${ticket.customerName}'s ticket is now in progress`
            );
            return;
        }
    };

    const handleComplete = (ticket) => {
        setResolved([...resolved, ticket]);
        setInProgress(inProgress.filter((tick) => tick.id !== ticket.id));
        setTickets(tickets.filter((tick) => tick.id !== ticket.id));
        toast(`Customer ${ticket.customerName}'s ticket is completed`);
        return;
    };

    return (
        <>
            <Navbar></Navbar>

            <Container>
                <div className="flex justify-between items-center gap-6 py-20  max-md:p-5">
                    <div class="w-full h-[250px] rounded-lg flex flex-col items-center justify-center text-white relative overflow-hidden bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]">
                        <img src={vectorleft} class="absolute top-0 left-0" />
                        <img
                            src={vectorRight}
                            class="absolute bottom-0 right-0"
                        />
                        <p class="text-[24px]">In-Progress</p>
                        <p class="text-[60px] font-semibold">
                            {inProgress.length}
                        </p>
                    </div>
                    <div class="w-full h-[250px] rounded-lg flex flex-col items-center justify-center text-white relative overflow-hidden bg-[linear-gradient(90deg,rgba(84,207,103.68,1),rgba(0,130,122.2,1)_100%)]">
                        <img src={vectorleft} class="absolute top-0 left-0" />
                        <img
                            src={vectorRight}
                            class="absolute bottom-0 right-0"
                        />
                        <p class="text-[24px]">In-Progress</p>
                        <p class="text-[60px] font-semibold">
                            {resolved.length}
                        </p>
                    </div>
                </div>
            </Container>
            <Container>
                <Suspense
                    fallback={
                        <div className="flex items-center justify-center h-screen bg-gray-100">
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 border-4 border-t-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
                                <div className="mt-4 text-xl text-gray-700">
                                    Loading...
                                </div>
                            </div>
                        </div>
                    }>
                    <div className="mb-20 max-md:p-5">
                        <h1 className="text-[24px] font-semibold mb-4">
                            Customer Tickets
                        </h1>
                        <div className="grid grid-cols-11 gap-8 max-md:grid-cols-1">
                            <div className="col-span-8 grid grid-cols-2 gap-6 max-md:grid-cols-1 max-lg:col-span-full cursor-pointer">
                                {tickets.map((ticket) => (
                                    <div
                                        onClick={() => handleCardClick(ticket)}
                                        className="shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] bg-white rounded-[5px] p-4">
                                        <div className="flex justify-between items-center mb-3">
                                            <h3 className="text-[18px] font-[500]">
                                                {ticket.title}
                                            </h3>
                                            <div
                                                class={`flex justify-center items-center rounded-full px-4 py-2 ${
                                                    ticket.status == 'Open'
                                                        ? 'bg-green-100'
                                                        : ticket.status ==
                                                          'In Progress'
                                                        ? 'bg-yellow-100'
                                                        : 'bg-red-100'
                                                }`}>
                                                <span
                                                    class={`w-4 h-4 rounded-full mr-2 ${
                                                        ticket.status == 'Open'
                                                            ? 'bg-green-600'
                                                            : ticket.status ==
                                                              'In Progress'
                                                            ? 'bg-yellow-600'
                                                            : 'bg-red-600'
                                                    }`}></span>
                                                <span
                                                    class={`text-green-700 font-medium ${
                                                        ticket.status == 'Open'
                                                            ? 'text-green-700'
                                                            : ticket.status ==
                                                              'In Progress'
                                                            ? 'text-yellow-700'
                                                            : 'text-red-700'
                                                    }`}>
                                                    {ticket.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <p>{ticket.description}</p>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="flex justify-center items-center gap-3">
                                                <p className="text-[14px] font-[400]">
                                                    {ticket.id}
                                                </p>
                                                <h5
                                                    className={`text-[14px] font-[500] uppercase ${
                                                        ticket.priority.toUpperCase() ==
                                                        'LOW PRIORITY'
                                                            ? 'text-green-500'
                                                            : ticket.priority.toUpperCase() ==
                                                              'MEDIUM PRIORITY'
                                                            ? 'text-yellow-500'
                                                            : ticket.priority.toUpperCase() ==
                                                              'HIGH PRIORITY'
                                                            ? 'text-red-500'
                                                            : 'text-gray-500'
                                                    }`}>
                                                    {ticket.priority.toUpperCase()}
                                                </h5>
                                            </div>
                                            <div className="flex justify-center items-center gap-3">
                                                <h3 className="text-[14px] font-[400]">
                                                    {ticket.customerName}
                                                </h3>
                                                <div className="flex justify-center items-center gap-2">
                                                    <i class="fa-regular fa-calendar"></i>
                                                    <p className="text-[14px] font-[400]">
                                                        {ticket.createdAt}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="col-span-3 mt-[-43px] flex flex-col gap-10 max-lg:mt-[0px] max-lg:col-span-full">
                                <div>
                                    <h1 className="text-[24px] font-semibold mb-2">
                                        Task Status
                                    </h1>
                                    <div className="">
                                        {inProgress.map((ticket) => (
                                            <div
                                                key={ticket.id}
                                                className="shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] bg-white rounded-[5px] p-4 mb-4">
                                                <h3 className="text-[18px] font-[500] mb-4">
                                                    {ticket.title}
                                                </h3>
                                                <button
                                                    onClick={() =>
                                                        handleComplete(ticket)
                                                    }
                                                    className="bg-green-600 text-white px-3 py-2 rounded w-full cursor-pointer">
                                                    Complete
                                                </button>
                                            </div>
                                        ))}
                                        {inProgress.length === 0 && (
                                            <p className="text-[#001931] text-[16px]">
                                                Select a ticket to add to Task
                                                Status
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <h1 className="text-[24px] font-semibold mb-2">
                                        Resolved Task
                                    </h1>
                                    <div className="">
                                        {resolved.map((ticket) => (
                                            <div
                                                key={ticket.id}
                                                className="shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] bg-[#e0e7ff] rounded-[5px] p-4 text-[18px] font-medium mb-4">
                                                {ticket.title}
                                            </div>
                                        ))}
                                        {resolved.length === 0 && (
                                            <p className="text-[#001931] text-[16px]">
                                                No resolved tasks yet.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Suspense>
            </Container>

            <Footer></Footer>
            <ToastContainer />
        </>
    );
}

export default App;
