import Svg from "../../utils/extra/Svg";
import { NavLink, useLocation } from "react-router-dom";
import type { SidebarBtnProps } from "../../utils/interfaces/components/sc.comps/Sidebar.btn";

function SidebarBtn({ text, svgType, svgTypeActive, route, activeCheck = true }: SidebarBtnProps) {
  const location = useLocation();

  const isActive = location.pathname == route;
  
  return (
    <NavLink
      to={route}
      className={() =>
        `sidebar-btn ${activeCheck && 'hoverable'} ${activeCheck && isActive ? "active" : !activeCheck && 'column'}`
      }
    >
      <div className={`sidebar-btn-container ${!activeCheck && 'column'}`}>
        <Svg type={svgTypeActive && isActive? svgTypeActive : svgType} />
        <span className="text-wrapper">{text}</span>
      </div>
    </NavLink>
  );
}

export default SidebarBtn;
