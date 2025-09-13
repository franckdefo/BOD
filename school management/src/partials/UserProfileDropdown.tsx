import { useState } from 'react';
import { FaEllipsisV, FaUser, FaSignOutAlt } from 'react-icons/fa'; 

const UserProfileDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleProfileClick = () => {
        alert('Aller au profil');
    };

    const handleLogoutClick = () => {
        alert('Se déconnecter');
    };

    return (
        <div style={{ position: 'relative' }}>
            <div className="flex gap-3 items-center">
                <div className="w-[35px] h-[35px] rounded-full bg-gray-300 flex items-center justify-center">
                    <FaUser size={20} color="#fff" /> 
                </div>
                <button onClick={toggleDropdown} style={{ background: 'none', border: 'none' }}>
                    <FaEllipsisV className="w-[6px] h-[20px]" color="#000" />
                </button>
            </div>
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '40px', 
                    right: '0',
                    backgroundColor: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.2)',
                    zIndex: 1000,
                }}>
                    <button onClick={handleProfileClick} className="text-[13px] cursor-pointer flex items-center gap-2" style={{ padding: '10px', width: '100%', textAlign: 'left' }}>
                        <FaUser size={16} /> 
                        Profil
                    </button>
                    <button onClick={handleLogoutClick} className="text-[13px] cursor-pointer flex items-center gap-2" style={{ padding: '10px', width: '100%', textAlign: 'left' }}>
                        <FaSignOutAlt size={16} />
                        Déconnecter
                    </button>
                </div>
            )}
        </div>
    );
};

export default UserProfileDropdown;
