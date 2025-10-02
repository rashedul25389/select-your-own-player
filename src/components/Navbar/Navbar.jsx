import React from 'react';
import navImg from '../../assets/logo.png';
import currencyImg from '../../assets/Currency.png';

const Navbar = ({ availableBlance }) => {
    return (
        <div className="flex justify-between items-center max-w-[1230px] mx-auto py-12">
            <div className="navbar-start">
                <div className="dropdown">
                    <div
                        tabIndex={0}
                        role="button"
                        className="btn btn-ghost lg:hidden"></div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li>
                            <a>Item 1</a>
                        </li>
                        <li>
                            <a>Parent</a>
                            <ul className="p-2">
                                <li>
                                    <a>Submenu 1</a>
                                </li>
                                <li>
                                    <a>Submenu 2</a>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <a>Item 3</a>
                        </li>
                    </ul>
                </div>
                <a className="">
                    <img className="w-[60px] h-[60px]" src={navImg} alt="" />
                </a>
            </div>
            <div className="navbar-end">
                <div className="hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li>
                            <a>Home</a>
                        </li>
                        <li>
                            <a>Fixture</a>
                        </li>
                        <li>
                            <a>Teams</a>
                        </li>
                        <li>
                            <a>Schedules</a>
                        </li>
                    </ul>
                </div>
                <div className="flex items-center ml-[40px] btn bg-white">
                    <span>{availableBlance} </span>
                    <span className="mx-1"> Coin</span>
                    <img src={currencyImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Navbar;
