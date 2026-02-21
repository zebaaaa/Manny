import { useNavigate } from "react-router-dom";

function Intro() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-orange-800 flex items-center justify-center p-6">
      <div className="max-w-3xl bg-orange-100 text-center rounded-lg shadow-lg p-10 ">
        <h1 className="text-4xl font-extrabold text-orange-800 mb-4">Manny</h1>
        <p className="text-gray-900 mb-6 text-lg">
          Your personal finance buddy — helping you plan, divide, and track your monthly income effortlessly.
        </p>

        <p className="text-gray-900 font-semibold mb-6">
          Manny helps you create a simple and customizable budget by dividing your salary into categories and subcategories. 
          You can follow the popular{" "}
          <a
            href="https://www.investopedia.com/ask/answers/022916/what-502030-budget-rule.asp"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold hover:text-white"
          >
            50/30/20 rule
          </a>
          , which suggests spending <strong>50%</strong> on needs, <strong>30%</strong> on wants, and saving <strong>20%</strong>. Explained through example below.
        </p>

        <h3 className="text-3xl font-semibold text-orange-800 mb-3">Category</h3>
        <ul className="text-left text-gray-900 mb-6 space-y-2">
          <li><strong>Salary:</strong> ₹100</li>
          <li><strong>Needs:</strong> ₹50</li>
          <li><strong>Wants:</strong> ₹30</li>
          <li><strong>Savings:</strong> ₹20</li>
        </ul>

        <h3 className="text-3xl font-semibold text-orange-800 mb-3"> Subcategories</h3>
        <p className="text-gray-900 font-semibold mb-4">Each category can have detailed subcategories for better tracking</p>
        <ul className="text-left text-gray-900 mb-8 space-y-2">
          <li><strong>Needs:</strong> Rent, Electricity, Groceries</li>
          <li><strong>Wants:</strong> Shopping, Movies</li>
          <li><strong>Savings:</strong> Emergency Fund, Mutual Funds</li>
        </ul>

        <button
          onClick={() => navigate("/home")}
          className="px-8 py-3 bg-white text-orange-800 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition"
        >
          Start App
        </button>
      </div>
    </div>
  );
}

export default Intro;
