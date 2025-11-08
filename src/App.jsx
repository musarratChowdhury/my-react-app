import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { addFruit, removeFruit } from "./app/features/fruitsSlice";
import { FaApple, FaPlus, FaTrash } from "react-icons/fa";

function App() {
  const fruits = useSelector((state) => state.fruitsBasket.fruits);
  const dispatch = useDispatch();
  const [newFruitName, setNewFruitName] = useState("");
  const [newFruitAmount, setNewFruitAmount] = useState(1);

  const handleAddFruit = () => {
    if (newFruitName.trim() !== "") {
      dispatch(
        addFruit({ name: newFruitName, amount: parseInt(newFruitAmount) })
      );
      setNewFruitName("");
      setNewFruitAmount(1);
    }
  };

  const handleDelete = (index) => {
    dispatch(removeFruit(index));
  };

  const getFruitIcon = (name) => {
    const fruit = name.toLowerCase();
    if (fruit.includes("apple")) return <FaApple className="text-red-500" />;
    if (fruit.includes("banana"))
      return <FaApple className="text-yellow-500" />;
    if (fruit.includes("orange"))
      return <FaApple className="text-orange-500" />;
    return <FaApple className="text-green-500" />;
  };

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-primary">
          Fruits Basket
        </h1>

        <div className="card bg-base-100 shadow-xl mb-8">
          <div className="card-body">
            <h2 className="card-title text-2xl">Add New Fruit</h2>
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-grow">
                <label className="label">
                  <span className="label-text">Fruit Name</span>
                </label>
                <input
                  type="text"
                  value={newFruitName}
                  onChange={(e) => setNewFruitName(e.target.value)}
                  placeholder="Enter fruit name"
                  className="input input-bordered w-full max-w-xs"
                />
              </div>

              <div className="flex-grow">
                <label className="label">
                  <span className="label-text">Amount</span>
                </label>
                <input
                  type="number"
                  value={newFruitAmount}
                  onChange={(e) => setNewFruitAmount(e.target.value)}
                  min="1"
                  className="input input-bordered w-full max-w-xs"
                />
              </div>

              <button
                onClick={handleAddFruit}
                className="btn btn-primary flex items-center gap-2"
              >
                <FaPlus /> Add Fruit
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Fruit</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {fruits.map((fruit, index) => (
                <tr key={index}>
                  <td className="flex items-center gap-3">
                    <span className="text-2xl">{getFruitIcon(fruit.name)}</span>
                    <span className="font-medium">{fruit.name}</span>
                  </td>
                  <td>
                    <span className="badge badge-primary badge-lg">
                      {fruit.amount}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(index)}
                      className="btn btn-error btn-outline btn-circle tooltip"
                      data-tip="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
