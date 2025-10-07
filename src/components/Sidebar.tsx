import SidebarBtn from './SC/Sidebar.btn';
import useMainStore from '../states/MainStore.store';
import Svg from '../utils/extra/Svg';
import ytLogo from '../assets/yt-logo-removebg-preview.png';
import fallbackChannel from '../assets/fallback-img.jpg';
import { NavLink, useLocation } from 'react-router-dom';
import { sidebarMainSvgs, sidebarOtherSvgs, sidebarUserContentSvgs } from '../utils/svgs';
import '../styles/Sidebar.css';
import { useEffect, useState } from 'react';

function Sidebar(){

  const location = useLocation();
  const { setShowSidebar, showSidebar } = useMainStore();
  const [ expandChannels, setExpandChannels ] = useState(false);
  const subcriptions = [
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
    {pfp: fallbackChannel, name: 'Channel Name', id: '3121421'},
  ];

   // Hide scrollbar when overlay is shown cuz its annoying 
    useEffect(() => {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
    }, []);

    useEffect(() => {
    if (showSidebar) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = 'var(--scrollbar-width)';
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [showSidebar]);


 return (
  <div onClick={() => setShowSidebar(false)} className={`sidebar-overlay ${showSidebar ? 'active' : ''}`}>
    <div onClick={(e) => e.stopPropagation()} className={`sidebar-cont ${showSidebar ? 'active' : ''}`}>
        <div className="sidebar-top">
          <button onClick={() => setShowSidebar(false)} className="menu-btn">
            <Svg type="burger" />
          </button>

          <NavLink to="/" className="youtube-logo">
            <img src={ytLogo} alt="Youtube logo" />
          </NavLink>
        </div>

        <div className='sidebar-center'>
          {sidebarMainSvgs.map((svg, i) => (
             <SidebarBtn key={`${svg.route} - ${i}`}  playlist={svg.playlist} text={svg.text} svgTypeActive={svg.svgTypeActive} svgType={svg.svgType} route={svg.route}/>
          ))}
        </div>
        
        <div className='sidebar-section-divider'/>

        <div className='sidebar-center'>
        <NavLink end to='/you' className="sidebar-btn large-text">
          {({ isActive }) => (
            <div className={`sidebar-btn-container ${isActive ? "active" : ""}`}>
              <span className="text-wrapper">You</span>
              <Svg type='right-arrow' />
            </div>
          )}
        </NavLink>
          {sidebarUserContentSvgs.map((svg, i) => (
             <SidebarBtn key={`${svg.route} - ${i}`}  playlist={svg.playlist} text={svg.text} svgTypeActive={svg.svgTypeActive ?? svg.svgType} svgType={svg.svgType} route={svg.route}/>
          ))}
        </div>

        <div className='sidebar-section-divider'/>
        
        <div className={`sidebar-center channels ${expandChannels && 'expanded'}`}>
        <NavLink end to='/subscriptions' className="sidebar-btn large-text">
          {({ isActive }) => (
            <div className={`sidebar-btn-container ${isActive ? "active" : ""}`}>
              <span className="text-wrapper">Subscriptions</span>
              <Svg type='right-arrow' />
            </div>
          )}
        </NavLink>

        {subcriptions.slice(0, expandChannels ? subcriptions.length : 5).map(c => {
          const isActive = `/channel/${c.id}` === location.pathname;

          return <NavLink    
          to={`/channel/${c.id}`}   
          className={() =>
          `sidebar-btn hoverable ${isActive && 'active'}`
          }>

           <div className='sidebar-btn-container'>
            <img className='channel-pfp-sidebar' src={c.pfp} alt={`profile picture for ${c.name}`}/>
            <p className='ellipsis'>{c.name}</p>
           </div>

          </NavLink>
        })}

        <div 
        onClick={() => setExpandChannels(expandChannels ? false : true)}
        className={`sidebar-btn hoverable small-svg`}>
          <div className='sidebar-btn-container'>
          <Svg type={expandChannels ? 'up-arrow' : 'down-arrow'} />
          <span className="text-wrapper">{expandChannels ? "Show Less" : "Show More"}</span>
          </div>
        </div>
        </div>

        <div className='sidebar-section-divider'/> 

        <div className='sidebar-center'>
          {sidebarOtherSvgs.map((svg, i) => (
             <SidebarBtn key={`${svg.route} - ${i}`} text={svg.text} svgTypeActive={svg.svgTypeActive} svgType={svg.svgType} route={svg.route} playlist={svg.playlist}/>
          ))}
        </div>

    </div>
  </div> 
 )
}
export default Sidebar;