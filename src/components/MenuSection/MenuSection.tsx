import type {MenuItem} from "../../types";
import MenuCard from "../MenuCard/MenuCard.tsx";
import './MenuSection.css';

interface Props {
    title: string;
    items: MenuItem[];
    onAdd: (item: MenuItem) => void;
}

const MenuSection = ({title, items, onAdd}: Props) => {
    return (
        <div className="menu-section">
            <h3 className="menu-section-title">{title}</h3>
            <div className="menu-grid">
                {items.map(item => (
                    <MenuCard
                        key={item.id}
                        name={item.name}
                        price={item.price}
                        image={item.image}
                        onAdd={() => onAdd(item)}
                    />
                ))}
            </div>
        </div>
    );
};

export default MenuSection;