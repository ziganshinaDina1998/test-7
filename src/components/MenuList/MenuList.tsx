import type {MenuItem} from "../../types";
import MenuSection from "../MenuSection/MenuSection.tsx";
import './MenuList.css';

interface Props {
    items: MenuItem[];
    onAdd: (item: MenuItem) => void;
}

const MenuList = ({items, onAdd}: Props) => {
    const rolls = items.filter(item => item.category === 'rolls');
    const drinks = items.filter(item => item.category === 'drinks');
    const desserts = items.filter(item => item.category === 'desserts');

    return (
        <div className="panel menu-panel">
            <h2 className="panel-title">Add items</h2>
            <MenuSection title="Rolls & Sushi" items={rolls} onAdd={onAdd} />
            <MenuSection title="Drinks" items={drinks} onAdd={onAdd} />
            <MenuSection title="Desserts" items={desserts} onAdd={onAdd} />
        </div>
    );
};

export default MenuList;