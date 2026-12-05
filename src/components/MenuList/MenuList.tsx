import type {MenuItem} from "../../types";
import MenuCard from "../MenuCard/MenuCard.tsx";
import './MenuList.css';

interface Props {
    items: MenuItem[];
    onAdd: (item: MenuItem) => void;
}

const MenuList = ({items, onAdd}: Props) => {
    return (
        <div className="panel menu-panel">
            <h2 className="panel-title">Add items</h2>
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

export default MenuList;