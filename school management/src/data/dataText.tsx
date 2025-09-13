import { MdDashboard, MdSchool, MdPeople, MdClass, MdGrade, MdHome, MdMessage } from "react-icons/md";

export const dataSidebarText = [
    {
        text: 'Dashboard',
        icon: <MdDashboard size={18} />,
        url: "/"
    },
    {
        text: "Elèves",
        icon: <MdSchool size={18} />,
        url: "/student-list"
    },
    {
        text: "Enseignants",
        icon: <MdPeople size={18} />,
        url: "/teacher-list"
    },
    {
        text: "Classes",
        icon: <MdClass size={18} />,
        url: "/class-list"
    },
    {
        text: "Résultats & Examens",
        icon: <MdGrade size={18} />,
        url: "/result-list"
    },
    {
        text: "Infrastructures",
        icon: <MdHome size={18} />,
        url: "/infrastructure-list"
    },
    {
        text: "Messages",
        icon: <MdMessage size={18} />,
        url: "/contact-list"
    }
];
