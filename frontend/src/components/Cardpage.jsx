import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem, totalPrice } = useCart();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Savatcha</h1>

      {cart.length === 0 && <p>Savatcha bo‘sh</p>}

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-3"
        >
          <div>
            <h2>{item.name}</h2>
            <p>${item.price}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-2 bg-gray-300 rounded"
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() => increaseQty(item.id)}
              className="px-2 bg-gray-300 rounded"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            className="text-red-500"
          >
            O‘chirish
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-bold">
            Jami: ${totalPrice}
          </h2>

          <button className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-xl">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;