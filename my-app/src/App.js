import logo from "./logo.svg";
import Timer from "./code/search";
import Redirect from "./redirect";
import "./App.css";
import { NavLink } from "react-router-dom";
import { Component } from "react";
import tree from "./tree.png"
import tittle from './tittle.png'
import Hamburger_icon from './Hamburger_icon.svg.png'
import first from './first.png'
import OOjs_UI_icon_close from './OOjs_UI_icon_close.svg.png'
import pexels_pixabay from './pexels_pixabay.png'
import pexels_guillaume_meuricemain from './pexels_guillaume_meuricemain.png'
import Rectanglebody from './Rectanglebody.png'
import Rectanglehead from './Rectanglehead.png'
import {useState} from 'react'
function App() {
  return (
    <>
  <header>
    <h1 className="">
      <img className="buttonheader_span" src={Hamburger_icon.svg} alt="" />
      <button
        className="buttonleft"
        onClick={Redirect}
      >
        Contact
      </button>
      <button
        className="buttonleft"
        onClick={Redirect}
      >
        Useful
      </button>
    </h1>
    <nav>
      <button
        className="buttonheader"
        onClick={Redirect}
      >
        Main
      </button>
      <button
        className="buttonheader"
        onClick={Redirect}
      >
        Forum
      </button>
      <button
        className="buttonheader"
        onClick={Redirect}
      >
        Mirror
      </button>
      <button
        className="buttonheader"
        onClick={Redirect}
      >
        Collections
      </button>
    </nav>
  </header>
  <div className="mobile_menu">
    <img
      className="stl_btn"
      src={OOjs_UI_icon_close.svg}
      alt="close"
      srcSet=""
    />
    <ul className="nav_list_style">
      <li>
        <button
          className="buttonheader_1"
          onClick={Redirect}
        >
          Mirror
        </button>
      </li>
      <li>
        <button
          className="buttonheader_1"
          onClick={Redirect}
        >
          Mirror
        </button>
      </li>
      <li>
        <button
          className="buttonheader_1"
          onclick="window.location.href='index2.html';"
        >
          Login
        </button>
      </li>
    </ul>
  </div>
  <div className="fade1">
    <ul>
      <li>
        <img className="image" src={pexels_guillaume_meuricemain} alt="image" id="buttom"/>
      </li>
    </ul>
  </div>
  <div className="buttom">
    <ul style={{ display: "flex" }}>
      <li>
        <p className="distance_between_bits">Ends in</p>
      </li>
      <li>
        <p className="distance_between_bits">Current Bit</p>
      </li>
    </ul>
    <ul style={{ display: "flex" }}>
      <p
        id="time"
        className="distance_between_bits"
        style={{ color: "aliceblue" }}
      >
        <Timer />
      </p>
      <p className="distance_between_bits" style={{ color: "aliceblue" }}>
        0.45BTN
      </p>
    </ul>
    <button
      className="bit_button"
      onClick={Redirect}
      style={{ padding: "0 80px 0 70px" }}
    >
      Place a Bid
    </button>
  </div>
  <div className="fade">
    <span className="explore">D</span>
    <span className="default">
      iscover and Collect The Best NFTs{" "}
      <span style={{ color: "#3e3f92" }}>Digital Art</span>
    </span>
    <br />
    <p className="default1">
      Get started with the easiest and most secure platform to buy and trade
      digital ART and NFT’s. Start exploring the world of digital art and NFTs
      today and take control of your digital assets with confidence!
    </p>
    <div>
      <button
        className="buttonleft1"
        onClick={Redirect}
      >
        Explore &gt; Now
      </button>
      <button
        className="buttonleft2"
        onClick={Redirect}
      >
        Learn More...
      </button>
    </div>
  </div>
  <div className="fade">
    <nav>
      <ul className="numbers_user">
        <li>89K</li>
        <li className="distance_between">70K</li>
        <li>90K</li>
      </ul>
      <ul className="text_beauty">
        <li>Art Work</li>
        <li className="distance_between_text">Artists</li>
        <li>Collections</li>
      </ul>
    </nav>
    <div>
      <p className="default3 distance_for_show">
        Amazing and Super Unique Art of This Week
      </p>
    </div>
    <div className="card_1">
      <div className="card_lay" id="parent-id">
        <img
          className="delete_but"
          src={OOjs_UI_icon_close}
          alt=""
          srcSet=""
        />
        <img
          className="show_image"
          src={tree}
          alt="image"
          srcSet=""
          data-title="test"
        />
        <span className="text_card">Surgeon, Daily Rife</span>
        <p className="end_text end_text_pad">Ending In:</p>
        <p id="time1" className="end_text">
          <Timer />
        </p>
        <span className="btn_amount">490ETH</span>
        <button
          className="buttonleft1"
          onClick={Redirect}
        >
          Place a bid
        </button>
      </div>
      <div className="card_lay" id="parent-id">
        <img
          className="delete_but"
          src={OOjs_UI_icon_close}
          alt=""
          srcSet=""
        />
        <img
          className="show_image"
          src={pexels_pixabay}
          alt="image"
          srcSet=""
          data-title="test1"
        />
        <span className="text_card">Surgeon, Jane Rife</span>
        <p className="end_text end_text_pad">Ending In:</p>
        <p id="time2" className="end_text">
          <Timer />
        </p>
        <span className="btn_amount">490ETH</span>
        <button
          className="buttonleft1"
          onClick={Redirect}
        >
          Place a bid
        </button>
      </div>
      <div className="card_lay" id="parent-id">
        <img
          className="delete_but"
          src={OOjs_UI_icon_close}
          alt=""
          srcSet=""
        />
        <img className="show_image" src={first} alt="image" srcSet="" />
        <span className="text_card">Surgeon, Ember Rife</span>
        <p className="end_text end_text_pad">Ending In:</p>
        <p id="time3" className="end_text">
          <Timer />
        </p>
        <span className="btn_amount">490ETH</span>
        <button
          className="buttonleft1"
          onClick={Redirect}
        >
          Place a bid
        </button>
      </div>
    </div>
    <div>
      <div className="nft_div">
        <img className="nft_wrap_image" src={Rectanglehead} alt="" />
        <img className="nft_wrap_image1" src={Rectanglebody} alt="" />
      </div>
      <div className="nft_sell">
        <span className="explore">C</span>
        <span className="default">reate And Sell Your Best NFTs</span>
        <br />
        <p className="default1">
          Start exploring the world of digital art and NFTs today and take
          control of your digital assets with confidence!
        </p>
        <div>
          <button
            className="buttonleft1"
            onClick={Redirect}
          >
            Create Now
          </button>
          <button
            className="buttonleft2"
            onClick={Redirect}
          >
            Learn More...
          </button>
        </div>
      </div>
    </div>
    <footer></footer>
  </div>
</>
  );
}
export default App;