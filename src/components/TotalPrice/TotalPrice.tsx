import './TotalPrice.css';

interface Props {
    price: number;
}

const TotalPrice = ({price}: Props) => {
    return (
        <div className="total-price-box">
            <span className="total-price-label">Total price:</span>
            <span className="total-price-value">{price} KGS</span>
        </div>
    );
};

export default TotalPrice;