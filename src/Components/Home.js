import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({ categories, setCategories, salary, setSalary }) => {
  const navigate = useNavigate();

  const [newCategory, setNewCategory] = useState({ name: '', amount: '' });

  // calculate totals
  const totalAmount = categories.reduce((sum, cat) => sum + Number(cat.amount || 0), 0);
  const remainingBalance = Number(salary || 0) - totalAmount;

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.amount) return;

    if (totalAmount + Number(newCategory.amount) > Number(salary)) {
      alert("Total amount cannot exceed salary!");
      return;
    }

    setCategories((prev) => [
      ...prev,
      { id: Date.now(), name: newCategory.name, amount: Number(newCategory.amount) }
    ]);

    setNewCategory({ name: "", amount: "" });
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const handleNextStep = () => {
    if (!salary) {
      alert("Please enter your salary before moving ahead.");
      return;
    }
    navigate("/second");
  };

  return (
    <div className="min-h-screen bg-orange-800 flex items-center justify-center p-6">
      <div className="max-w-3xl bg-orange-100 text-center rounded-lg shadow-lg p-10 ">
         <h2 className='text-4xl font-extrabold text-orange-800 mb-4'>Manny</h2>

      {/* ✅ Corrected Salary Input */}
      <label className='text-orange-800 font-semibold p-2'>Salary</label>
      <input
        type="number"
        placeholder="Enter your salary (₹)"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      {/* 🔹 Remaining Balance updates live */}
      <p className='text-orange-800 font-semibold'>
        Remaining Balance: ₹{remainingBalance} (
        {salary ? ((remainingBalance / salary) * 100).toFixed(2) : 100}%)
      </p>

      {/* Categories List */}
      {categories.map((cat) => (
        <div  
        className='text-orange-800 font-semibold mb-2 px-2'
        key={cat.id}>
          {cat.name} - ₹{cat.amount} (
          {salary ? ((cat.amount / salary) * 100).toFixed(2) : 0}%)
          <button 
          className='text-orange-800 rounded-lg shadow-lg bg-orange-300 p-2 m-1'
          onClick={() => handleDelete(cat.id)}>
            Delete
            </button>
        </div>
      ))}

      {/* Add New Category */}
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Category name"
          value={newCategory.name}
          onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Amount (₹)"
          value={newCategory.amount}
          onChange={(e) => setNewCategory({ ...newCategory, amount: e.target.value })}
          style={{ width: "100px", marginLeft: "10px" }}
        />
        <button 
        className='text-orange-800 rounded-lg shadow-lg bg-orange-300 p-2'
        onClick={handleAddCategory} style={{ marginLeft: "10px" }}>
          Add
        </button>
      </div>

      {/* Navigation */}
      <button
      className='text-orange-800 rounded-lg shadow-lg bg-orange-300 p-2' 
      onClick={handleNextStep} style={{ marginTop: "10px" }}>
        Next Step
      </button>
      </div>
     
    </div>
  );
};

export default Home;
