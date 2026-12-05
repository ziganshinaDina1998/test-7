import type {ReactNode} from "react";
import type {OrderItem} from "../../types";
import OrderItemRow from "../OrderItemRow/OrderItemRow.tsx";
import TotalPrice from "../TotalPrice/TotalPrice.tsx";
import './OrderDetails.css';

interface Props {
    items: OrderItem[];
    totalPrice: number;
    onIncrease: (id: string) => void;
    onDecrease: (id: string) => void;
    onRemove: (id: string) => void;
}

const OrderDetails = ({items, totalPrice, onIncrease, onDecrease, onRemove}: Props) => {
    let orderContent: ReactNode = (
        <div className="order-empty">
            <p>Order is empty!</p>
            <p>Please add some items!</p>
        </div>
    );

    if (items.length > 0) {
        orderContent = (
            <>
                <div className="order-list">
                    {items.map(item => (
                        <OrderItemRow
                            key={item.id}
                            name={item.name}
                            count={item.count}
                            total={item.price * item.count}
                            onIncrease={() => onIncrease(item.id)}
                            onDecrease={() => onDecrease(item.id)}
                            onRemove={() => onRemove(item.id)}
                        />
                    ))}
                </div>
                <TotalPrice price={totalPrice} />
            </>
        );
    }

    return (
        <div className="panel order-panel">
            <h2 className="panel-title">Order Details</h2>
            {orderContent}
        </div>
    );
};

export default OrderDetails;