import React, { useRef } from "react";
import { useLocation } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Third = () => {
  const location = useLocation();
  const { categories, subcatList, salary, remainingMoney } = location.state;
  const pdfRef = useRef();

  // -------------------
  // MAIN CATEGORY PIE
  // -------------------
  const mainData = {
    labels: categories.map((cat) => cat.name),
    datasets: [
      {
        label: "Main Categories",
        data: categories.map((cat) => cat.amount),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"],
        hoverOffset: 10,
      },
    ],
  };

  // -------------------
  // MESSAGE BASED ON REMAINING BALANCE
  // -------------------
  let message = "";
  let colorClass = "";
  const tenPercent = salary * 0.1;

  if (remainingMoney === 0) {
    message = "💸 Your money is all spent! Try to save at least 20% next time.";
    colorClass = "text-red-600";
  } else if (remainingMoney < 0) {
    message =
      "⚠️ You’ve overspent! Review your expenses and cut down where possible.";
    colorClass = "text-orange-600";
  } else if (remainingMoney < tenPercent) {
    message = `⚠️ Your savings are less than 10% of your salary (₹${remainingMoney}). Try to save more!`;
    colorClass = "text-yellow-600";
  } else {
    message = `🎉 Great job! You still have ₹${remainingMoney} remaining — consider saving it.`;
    colorClass = "text-green-600";
  }

  // -------------------
  // PDF DOWNLOAD FUNCTION
  // -------------------
  const handleDownloadPDF = () => {
    const input = pdfRef.current;
    html2canvas(input, { 
      scale: 3,
      useCORS: true, 
      backgroundColor: "#bd682cff"

     }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      pdf.save("finance_summary.pdf");
    });
  };

  return (
    //max-w-5xl mx-auto p-6
    <div className=" mx-8 bg-orange-800 ">
      <div ref={pdfRef}>
        <h2 className="text-2xl font-bold text-center text-orange-100 mb-4">
          Expense Distribution
        </h2>

        <div className="text-center mb-4">
          <p className="text-white text-lg">Total Salary: ₹{salary}</p>
          <p className="text-white font-semibold">
            Remaining Balance: ₹{remainingMoney}
          </p>
        </div>

        {/* MAIN PIE CHART */}
        <div className="w-96 mx-auto mt-10 mb-10 px-20 border-orange-200 rounded-2xl shadow-sm  bg-orange-100 ">
          <Pie data={mainData} />
        </div>

        {/* CATEGORY DETAILS + SUBCATEGORY PIE CHARTS */}
        {categories.map((cat) => {
          const subcats = subcatList[cat.name] || [];
          const used = subcats.reduce(
            (sum, item) => sum + Number(item.amount),
            0
          );
          const remaining = (cat.amount || 0) - used;

          const subData = {
            labels: [...subcats.map((s) => s.subcat), "Remaining"],
            datasets: [
              {
                label: `${cat.name} Breakdown`,
                data: [
                  ...subcats.map((s) => s.amount),
                  remaining > 0 ? remaining : 0,
                ],
                backgroundColor: [
                  "#36A2EB",
                  "#FFCE56",
                  "#4BC0C0",
                  "#9966FF",
                  "#FF9F40",
                ],
                hoverOffset: 10,
              },
            ],
          };
          // flex justify-center items-start  flex-wrap
          // border-gray-200 rounded-2xl shadow-sm  bg-gray-50 
          //gap-8 mt-4 mb-4 w-96 mx-auto mb-10 px-20
          return (
            <div
              key={cat.id}
              className=" border-orange-200 rounded-2xl shadow-sm  bg-orange-100 text-center 
               mt-2 w-96 mx-auto mb-2 px-20 py-5"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {cat.name} (Allocated: ₹{cat.amount})
              </h3>
              <div className=" ">
                <Pie data={subData} />
              </div>
              <p className="text-gray-700">
                Used: ₹{used} | Remaining: ₹{remaining}
              </p>
            </div>
          );
        })}

        {/* TABLE SECTION */}
        <div className="mt-5 overflow-x-auto border-orange-200 rounded-2xl shadow-sm  bg-orange-100 px-10 py-5">
          <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
            Detailed Expense Table
          </h3>
          <table className="w-full border-collapse border border-gray-300 text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Category</th>
                <th className="border p-2">Subcategory</th>
                <th className="border p-2">Used Amount</th>
                <th className="border p-2">Remaining</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => {
                const subcats = subcatList[cat.name] || [];
                const used = subcats.reduce(
                  (sum, item) => sum + Number(item.amount),
                  0
                );
                const remaining = (cat.amount || 0) - used;

                if (subcats.length === 0) {
                  return (
                    <tr key={cat.name}>
                      <td className="border p-2">{cat.name}</td>
                      <td className="border p-2 text-gray-500 italic">
                        No subcategories
                      </td>
                      <td className="border p-2">₹0</td>
                      <td className="border p-2">₹{cat.amount}</td>
                    </tr>
                  );
                }

                return subcats.map((sub, i) => (
                  <tr key={`${cat.name}-${i}`}>
                    <td className="border p-2">{cat.name}</td>
                    <td className="border p-2">{sub.subcat}</td>
                    <td className="border p-2">₹{sub.amount}</td>
                    {i === 0 && (
                      <td
                        className="border p-2 text-center font-semibold"
                        rowSpan={subcats.length}
                      >
                        ₹{remaining}
                      </td>
                    )}
                  </tr>
                ));
              })}
            </tbody>
          </table>
        </div>

        {/* FINAL MESSAGE */}
        <div className={`text-center text-white text-lg font-semibold mt-1 mb-2 ${colorClass}`}>
          {message}
        </div>
      </div>

      {/* DOWNLOAD BUTTON */}
      <div className="text-center mt-6 py-1">
        <button
          onClick={handleDownloadPDF}
          className="bg-orange-100 text-orange-800 font-semibold px-4 py-2 rounded-lg hover:bg-white transition-all"
        >
          Download as PDF
        </button>
      </div>
    </div>
  );
};

export default Third;
