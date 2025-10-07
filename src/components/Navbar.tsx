import Svg from "../utils/extra/Svg";
import ytLogo from "../assets/yt-logo-removebg-preview.png";
import testPfp from "../assets/react.svg";
import useMainStore from "../states/MainStore.store";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const navi = useNavigate();
  const { isMobile, setShowSidebar, showSidebar } = useMainStore();
  const [term, setTerm] = useState<string>("");
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [listening, setListening] = useState(false);

  const isSearchMode = isMobile && showSearch;

  useEffect(() => console.log(showSidebar), [showSidebar])

  function search() {
    if (term.trim().length > 0) {
      navi(`/search/${term}`);
    }
  }

  function startVoiceSearch() {
    const SpeechRecognitionClass =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      alert("Your browser does not support voice recognition.");
      return;
    }

    const recognition = new SpeechRecognitionClass();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setTerm(transcript);
      navi(`/search/${transcript}`);
    };

    recognition.onerror = (event: any) => {
      console.error(event.error);
      setListening(false);
    };

    recognition.start();
  }

  return (
    <div className="navbar">
      {/* === Left Section === */}
      {!isSearchMode && (
        <div className="navbar-left">
          <button onClick={() => setShowSidebar(!showSidebar)} className="menu-btn">
            <Svg type="burger" />
          </button>

          <NavLink to="/" className="youtube-logo">
            <img src={ytLogo} alt="Youtube logo" />
          </NavLink>
        </div>
      )}

      {/* === Center Section (Search + Mic) === */}
      <div className={`navbar-center ${isSearchMode ? "expanded" : ""}`}>
          <div className="search-input-wrapper">
            {/* Back arrow for mobile search */}
            {isMobile && isSearchMode && (
              <p
                className="svg small left"
                onClick={() => setShowSearch(false)}
              >
                <Svg type="left-arrow" />
              </p>
            )}

            {(isSearchMode || !isMobile) && <>
            <input
              placeholder="Search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            <button className="search-btn" onClick={search}>
              <Svg type="search" />
            </button>
            </>
            }

          {/* Microphone button */}
          <button
            className={`genric-btn mic-btn
              ${isMobile && !showSearch && "no-bg"}
              ${listening && "listening"}`}
            onClick={startVoiceSearch}
          >
            <Svg type="microphone" />
          </button>
          </div>

        {/* Show search button on mobile if input hidden */}
        {isMobile && !showSearch && (
          <button
            className={`genric-btn 
            search
            ${isMobile && !showSearch && "no-bg"}
            `}
            onClick={() => setShowSearch(true)}
          >
            <Svg type="search" />
          </button>
        )}
      </div>

      {/* === Right Section === */}
      {!isSearchMode && (
        <div className="navbar-right">
          <button className="genric-btn bold">
            <Svg type="plus" />
            <span>Create</span>
          </button>

          <button className="menu-btn">
            <Svg type="noti" />
          </button>

          <img src={testPfp} className="pfp" alt="Profile" />
        </div>
      )}
    </div>
  );
}

export default Navbar;
