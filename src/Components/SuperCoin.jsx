import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

function SuperCoinCount() {

    // Initialize state with 0
    const [superCoins, setSuperCoins] = useState(0);
    const cartItems = useSelector(state => state.cart.cartItems);
    const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    useEffect(() => {
        if (totalAmount < 10) {
        setSuperCoins(0);
        } else if (totalAmount >= 10 && totalAmount < 50) {
        setSuperCoins(10);
        } else if (totalAmount >= 50 && totalAmount < 100) {
        setSuperCoins(20);
        } else {
        setSuperCoins(30);
        }
    }, [totalAmount]);

  return (
    <div className="super-coins" style={{textAlign:'center'}}>
      <h2>You have: {superCoins} Super Coins</h2>
    </div>
  );
}

export default SuperCoinCount;