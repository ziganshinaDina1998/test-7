import {useState} from "react";
import type {MenuItem, OrderItem} from "../types";
import OrderDetails from "../components/OrderDetails/OrderDetails.tsx";
import MenuList from "../components/MenuList/MenuList.tsx";
import philadelphiaImage from '../assets/philadelphia.jpeg';
import californiaImage from '../assets/california.jpeg';
import tempuraImage from '../assets/tempura.jpeg';
import nigiriImage from '../assets/nigiri.jpeg';
import teaImage from '../assets/tea.jpeg';
import lemonadeImage from '../assets/lemonade.jpeg';
import mochiImage from '../assets/mochi.jpeg';
import cheesecakeImage from '../assets/cheesecake.jpeg';
import './App.css';

const MENU_ITEMS: MenuItem[] = [
    { id: 'philadelphia', name: 'Philadelphia Roll', price: 650, image: philadelphiaImage, category: 'rolls' },
    { id: 'california', name: 'California Roll', price: 540, image: californiaImage, category: 'rolls' },
    { id: 'tempura', name: 'Tempura Roll', price: 590, image: tempuraImage, category: 'rolls' },
    { id: 'nigiri', name: 'Salmon Nigiri', price: 390, image: nigiriImage, category: 'rolls' },
    { id: 'tea', name: 'Green Tea', price: 220, image: teaImage, category: 'drinks' },
    { id: 'lemonade', name: 'Citrus Lemonade', price: 260, image: lemonadeImage, category: 'drinks' },
    { id: 'mochi', name: 'Mochi Dessert', price: 280, image: mochiImage, category: 'desserts' },
    { id: 'cheesecake', name: 'Matcha Cheesecake', price: 360, image: cheesecakeImage, category: 'desserts' },
];

const getTotalPrice = (orderItems: OrderItem[]) => {
    let total = 0;

    for (let i = 0; i < orderItems.length; i++) {
        total += orderItems[i].price * orderItems[i].count;
    }

    return total;
};

const App = () => {
    const [order, setOrder] = useState<OrderItem[]>([]);

    const addItem = (menuItem: MenuItem) => {
        setOrder(prevState => {
            const index = prevState.findIndex(item => item.id === menuItem.id);

            if (index !== -1) {
                const copyOrder = [...prevState];
                const copyItem = { ...copyOrder[index] };
                copyItem.count++;
                copyOrder[index] = copyItem;
                return copyOrder;
            }

            return [
                ...prevState,
                {
                    id: menuItem.id,
                    name: menuItem.name,
                    price: menuItem.price,
                    count: 1,
                },
            ];
        });
    };

    const increaseItem = (id: string) => {
        setOrder(prevState => prevState.map(item => {
            return item.id === id ? { ...item, count: item.count + 1 } : item;
        }));
    };

    const decreaseItem = (id: string) => {
        setOrder(prevState => {
            const index = prevState.findIndex(item => item.id === id);

            if (index === -1) {
                return prevState;
            }

            if (prevState[index].count > 1) {
                const copyOrder = [...prevState];
                const copyItem = { ...copyOrder[index] };
                copyItem.count--;
                copyOrder[index] = copyItem;
                return copyOrder;
            }

            return prevState.filter(item => item.id !== id);
        });
    };

    const removeItem = (id: string) => {
        setOrder(prevState => prevState.filter(item => item.id !== id));
    };

    const totalPrice = getTotalPrice(order);

    return (
        <div className="kiosk-wrapper">
            <header className="kiosk-header">
                <h1 className="kiosk-title">Sushi Bar</h1>
            </header>
            <div className="kiosk-layout">
                <OrderDetails
                    items={order}
                    totalPrice={totalPrice}
                    onIncrease={increaseItem}
                    onDecrease={decreaseItem}
                    onRemove={removeItem}
                />
                <MenuList
                    items={MENU_ITEMS}
                    onAdd={addItem}
                />
            </div>
        </div>
    );
};

export default App;