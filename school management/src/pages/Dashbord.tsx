import Layout from '../partials/Layout';
import { useTranslation } from 'react-i18next';
import { FaUsers, FaTrophy, FaTicketAlt } from 'react-icons/fa'; 

const InfoCard: React.FC<{ icon: JSX.Element; color: string; text: string; number: string }> = ({ icon, color, text, number }) => {
    return (
        <div className="flex flex-row gap-5 items-center">
            <div className={`w-[64px] h-[64px] rounded-full flex items-center justify-center ${color}`}>
                {icon} 
            </div>
            <div>
                <span className='text-[13px] font-[400] text-gray-600'>{text}</span>
                <h4 className='text-xl font-bold'>{number}</h4>
            </div>
        </div>
    );
};

const Dashbord: React.FC = () => {
    const { t } = useTranslation();

    const statenbr = [
        {
            text: t("nbr_user"),
            nbr: "1024",
            color: "bg-blue-500",
            icon: <FaUsers size={30} color="#fff" /> 
        },
        {
            text: t("nbr_battle"),
            nbr: "100",
            color: "bg-yellow-500", 
            icon: <FaTrophy size={30} color="#fff" /> 
        },
        {
            text: t("nbr_ticket"),
            nbr: "800",
            color: "bg-pink-500", 
            icon: <FaTicketAlt size={30} color="#fff" /> 
        },
    ];

    return (
        <Layout>
            <div className="w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {
                        statenbr.map((item, index) => (
                            <div key={index} className="bg-white rounded-[15px] px-10 py-5 shadow-lg flex items-center justify-between">
                                <InfoCard 
                                    icon={item.icon} 
                                    color={item.color} 
                                    text={item.text} 
                                    number={item.nbr} 
                                />
                            </div>
                        ))
                    }
                </div>
            </div>
        </Layout>
    );
};

export default Dashbord;
