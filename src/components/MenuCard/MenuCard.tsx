import type {MouseEventHandler} from "react";
import './MenuCard.css';

interface Props {
    name: string;
    price: number;
    image: string;
    onAdd: MouseEventHandler;
}

const MenuCard = (props: Props) => {
    const { name, price, image, onAdd } = props;

    return (
        <button className="menu-card" onClick={onAdd}>
            <img src={image} alt={name} className="menu-card-img" />
            <span className="menu-card-info">
        <span className="menu-card-name">{name}</span>
        <span className="menu-card-price">Price: {price} KGS</span>
      </span>
        </button>
    );
};

export default MenuCard;