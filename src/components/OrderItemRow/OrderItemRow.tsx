import type {MouseEventHandler} from "react";
import './OrderItemRow.css';

interface Props {
    name: string;
    count: number;
    total: number;
    onRemove: MouseEventHandler;
}

const OrderItemRow = (props: Props) => {
    const { name, count, total, onRemove } = props;

    return (
        <div className="order-row">
            <span className="order-row-name">{name}</span>
            <div className="order-row-right">
                <span className="order-row-count">x{count}</span>
                <span className="order-row-price">{total} KGS</span>
                <button className="order-remove-btn" onClick={onRemove}>
                    ✕
                </button>
            </div>
        </div>
    );
};

export default OrderItemRow;