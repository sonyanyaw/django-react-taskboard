import { useState } from "react";
import "./sidebar.scss"

function Sidebar() {
    const menu_items = ["Home"];
    console.log(menu_items.length)

    const [activeItem, setActiveItem] = useState("Home");

    const handleItemClick = (itemName: string) => {
        setActiveItem(itemName); 
    };


    return (
        <>
        <div className="sidebar">
            <div className="sidebar-menu">
                {menu_items.map((t) => (
                    <div 
                        className={`menu-item ${t === activeItem ? 'item--active' : ''}`} 
                        key={t}
                        onClick={() => handleItemClick(t)} // Обработчик клика
                    >
                        <p>{t}</p>
                    </div>
                ))}

            </div>
            <br />
            <div className="sidebar-setting">
                

            </div>
        </div>
        </>
    )
}

export default Sidebar;