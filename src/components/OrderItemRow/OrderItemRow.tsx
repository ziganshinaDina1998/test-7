import type {MouseEventHandler} from "react";
import './OrderItemRow.css';

interface Props {
    name: string;
    count: number;
    total: number;
    onIncrease: MouseEventHandler;
    onDecrease: MouseEventHandler;
    onRemove: MouseEventHandler;
}

const OrderItemRow = (props: Props) => {
    const { name, count, total, onIncrease, onDecrease, onRemove } = props;

    return (
        <div className="order-row">
            <span className="order-row-name">{name}</span>
            <div className="order-row-right">
                <div className="order-row-controls">
                    <button className="order-qty-btn" onClick={onDecrease}>
                        -
                    </button>
                    <span className="order-row-count">x{count}</span>
                    <button className="order-qty-btn" onClick={onIncrease}>
                        +
                    </button>
                </div>
                <span className="order-row-price">{total} KGS</span>
                <button className="order-remove-btn" onClick={onRemove}>
                    ✕
                </button>
            </div>
        </div>
    );
};

export default OrderItemRow;