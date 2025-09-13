import { LayoutProps } from "../data/interfaces";
import { Link } from "react-router-dom";
import { dataSidebarText } from '../data/dataText';
import LanguageSwitcher from "./LanguageSwitcher";
import UserProfileDropdown from "./UserProfileDropdown";
import { useTranslation } from 'react-i18next';
import { FaCog, FaSignInAlt } from 'react-icons/fa';
import { MdClass, MdDashboard, MdGrade, MdHome, MdMessage, MdNotifications, MdPeople, MdSchool } from "react-icons/md";

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { t } = useTranslation();

  return (
    <div className="relative w-full h-auto bg-blue box-border pr-6 py-4 flex z-[999]">
      <div className="w-[13%] flex flex-col justify-between text-white pb-10">
        <div className="flex flex-col gap-12 ">
          <span className="pl-6">
            <img src="{logo}" alt="logo" className="w-[178px] h-[93px]" />
          </span>

          <div className="flex flex-col text-[13px] gap-4  ">
            {
              dataSidebarText.map((item, index) => {
                let IconComponent;
                switch (item.text) {
                  case 'Dashboard':
                    IconComponent = <MdDashboard size={20} />;
                    break;
                  case 'Elèves':
                    IconComponent = <MdSchool size={20} />;
                    break;
                  case 'Enseignants':
                    IconComponent = <MdPeople size={20} />;
                    break;
                  case 'Classes':
                    IconComponent = <MdClass size={20} />;
                    break;
                  case 'Résultats & Examens':
                    IconComponent = <MdGrade size={20} />;
                    break;
                  case 'Infrastructures':
                    IconComponent = <MdHome size={20} />;
                    break;
                  case 'Messages':
                    IconComponent = <MdMessage size={20} />;
                    break;
                  default:
                    IconComponent = <MdDashboard size={20} />;
                    break;
                }
                return (
                  <Link to={item.url} className=" h-[36px]   flex  items-center gap-8" key={index}>
                    <div className={`h-full w-[6px] ${window.location.pathname === item.url ? "bg-white" : null} rounded-r-[50px]`}></div>
                    <div className="flex gap-3">
                      <span className="text-white">{IconComponent}</span> 
                      <span> {t(`${item.text}`)}</span>
                    </div>
                  </Link>
                )
              })
            }
          </div>

        </div>
        <div className="flex flex-col  text-[13px]">
          <Link className="h-[36px]   flex  items-center gap-8" to="/setting">
            <div className={`h-full w-[6px] ${window.location.pathname === "/setting" ? "bg-white" : null} rounded-r-[50px]`}></div>
            <div className="flex gap-3">
              <span>
                <FaCog size={18} /> 
              </span>
              <span>  {t("param")}</span>
            </div>
          </Link>
          <Link className="h-[36px]   flex  items-center gap-8" to="">
            <div className={`h-full w-[6px] ${window.location.pathname === "/sign" ? "bg-white" : null} rounded-r-[50px]`}></div>
            <div className="flex gap-3">
              <span>
                <FaSignInAlt size={18} /> 
              </span>
              <span> Sign in</span>
            </div>
          </Link>
        </div>
      </div>
      <div className="w-[87%] bg_white rounded-[20px] p-6">
        <div className="h-[10%] w-full flex items-center justify-between">
          <h5 className="text-[23px]">Hi user</h5>
          <div className="flex flex-row gap-14 items-center">
            <div className="flex items-center gap-6">
              <LanguageSwitcher />
              <div className="">
                <MdNotifications className="size-8 cursor-pointer"/>
              </div>
            </div>
            <div>
              <UserProfileDropdown />
            </div>
          </div>
        </div>
        <div className="h-[88%] w-full py-8">
          {children}
        </div>

      </div>
    </div>
  )
}

export default Layout;
