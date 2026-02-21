import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Second = ({ categories, salary }) => {
  const [input, setInput] = useState({});
  const [subcatList, setSubcatList] = useState({});
  const navigate = useNavigate();

  // Calculate remaining balance for each category (in rupees)
  const getBalance = (cat) => {
    const allocated = Number(cat.amount || 0);

    // sum of subcategory amounts for this category
    const used = (subcatList[cat.name] || []).reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

    return allocated - used; // remaining balance in rupees
  };

  // Calculate total remaining money (salary - total spent)
  const getRemainingMoney = () => {
    const totalExpenses = Object.values(subcatList)
      .flat()
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    return Number(salary || 0) - totalExpenses;
  };

  // Handle input changes for subcategory form
  const handleChange = (catName, field, value) => {
    setInput((prev) => ({
      ...prev,
      [catName]: {
        ...prev[catName],
        [field]: value,
      },
    }));
  };

  // Add subcategory (local only)
  const handleAddSubcat = (cat) => {
    const catData = input[cat.name];
    if (!catData || !catData.subcat || !catData.amount) return;

    const newItem = {
      id: Date.now(),
      subcat: catData.subcat,
      amount: Number(catData.amount),
    };

    setSubcatList((prev) => ({
      ...prev,
      [cat.name]: [...(prev[cat.name] || []), newItem],
    }));

    // clear inputs
    setInput((prev) => ({
      ...prev,
      [cat.name]: { subcat: "", amount: "" },
    }));
  };

  // Delete subcategory (local only)
  const handleDeleteSubcat = (catName, subId) => {
    setSubcatList((prev) => ({
      ...prev,
      [catName]: (prev[catName] || []).filter((item) => item.id !== subId),
    }));
  };

  const handleGoToChart = () => {
    const remainingMoney = getRemainingMoney();
    navigate("/charts", { state: { categories, subcatList, salary, remainingMoney } });
  };

  return (
    <div className="min-h-screen bg-orange-800 flex items-center justify-center p-6">
      <div className="max-w-3xl bg-orange-100 text-center rounded-lg shadow-lg p-10 ">
         <h2 className='text-4xl font-extrabold text-orange-800 mb-4'>Category</h2>
      {categories.map((cat, idx) => {
        const catInputs = input[cat.name] || { subcat: "", amount: "" };

        return (
          <div key={idx}>
            <h3 className='text-orange-800 font-semibold p-2'>{cat.name}</h3>

            {/* Remaining Balance in rupees */}
            <label className='text-orange-800 font-semibold p-2'>Remaining Balance</label>
            <input type="Number" value={getBalance(cat)} readOnly />
            <br />
            <br />

            {/* Subcategory Inputs */}
            <div className="input-row">
              <input
                type="text"
                placeholder="sub category"
                value={catInputs.subcat}
                onChange={(e) => handleChange(cat.name, "subcat", e.target.value)}
              />
              <input
                type="Number"
                placeholder="amount"
                value={catInputs.amount}
                onChange={(e) => handleChange(cat.name, "amount", e.target.value)}
              />
              <button 
              className='text-orange-800 font-semibold p-2 rounded-lg shadow-lg bg-orange-300  m-1'
              onClick={() => handleAddSubcat(cat)}>
                Add
                </button>

              {/* Subcategory List */}
              <ul>
                {(subcatList[cat.name] || []).map((item) => (
                  <li className='text-orange-900 font-semibold p-2 m-1' key={item.id}>
                    {item.subcat}: ₹{item.amount}
                    <button
                      className='text-orange-900 font-semibold rounded-lg shadow-lg bg-orange-300 p-2 m-1'
                      onClick={() => handleDeleteSubcat(cat.name, item.id)}
                      style={{ marginLeft: "10px", color: "red" }}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
      <button 
      className='text-orange-900 font-semibold rounded-lg shadow-lg bg-orange-300 p-2 m-1'
      onClick={handleGoToChart} style={{ marginTop: "20px" }}>
        View Pie Chart
      </button>

      {/* Optional total remaining money */}
      <p className='text-orange-800 font-semibold p-2'><b>Total Remaining Salary:</b> ₹{getRemainingMoney()}</p>
      </div>
      
    </div>
  );
};

export default Second;
