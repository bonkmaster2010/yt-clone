import SidebarBtn from './SC/Sidebar.btn';
import useMainStore from '../states/MainStore.store';
import Svg from '../utils/extra/Svg';
import ytLogo from '../assets/yt-logo-removebg-preview.png';
import { NavLink } from 'react-router-dom';
import { sidebarMainSvgs, sidebarOtherSvgs, sidebarUserContentSvgs } from '../utils/svgs';
import '../styles/Sidebar.css';

function Sidebar(){

  const { setShowSidebar, showSidebar } = useMainStore();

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
             <SidebarBtn key={`${svg.route} - ${i}`} text={svg.text} svgTypeActive={svg.svgTypeActive} svgType={svg.svgType} route={svg.route}/>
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
             <SidebarBtn key={`${svg.route} - ${i}`} text={svg.text} svgTypeActive={svg.svgTypeActive ?? svg.svgType} svgType={svg.svgType} route={svg.route}/>
          ))}
        </div>

        <div className='sidebar-section-divider'/>

          {sidebarOtherSvgs.map((svg, i) => (
             <SidebarBtn key={`${svg.route} - ${i}`} text={svg.text} svgTypeActive={svg.svgTypeActive} svgType={svg.svgType} route={svg.route}/>
          ))}
    </div>
  </div> 
 )
}
export default Sidebar;