import Svg from "../../utils/extra/Svg";
import { NavLink, useLocation, useSearchParams } from "react-router-dom";
import type { SidebarBtnProps } from "../../utils/interfaces/components/sc.comps/Sidebar.btn";

function SidebarBtn({ text, svgType, svgTypeActive, route, activeCheck = true, playlist = null }: SidebarBtnProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const list = searchParams.get("list");
  const isActive = playlist == null ? location.pathname == route : list?.toLowerCase() === playlist.toLowerCase();
  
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
