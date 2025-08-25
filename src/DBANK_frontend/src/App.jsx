import { useEffect, useState } from "react";
import { DBANK_backend } from "declarations/DBANK_backend";

function App() {
  const [currentValue, setCurrentValue] = useState();
  const [topUpAmount, setTopUpAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [loading, setLoading] = useState(false); // State to track loading

  const getBalance = async () => {
    const value = await DBANK_backend.get_balance();
    console.log("Current balance:", value);
    if (value) {
      setCurrentValue(value.toFixed(2));
    }
  };

  const handleDeposit = async () => {
    try {
      setLoading(true); // Start loading
      if (topUpAmount) {
        await DBANK_backend.deposit(parseFloat(topUpAmount));
        setTopUpAmount(""); // Clear the input field
        DBANK_backend.compoundBalance()
        getBalance(); // Refresh the balance

      }
    } catch (error) {
      console.error("Error during deposit:", error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleWithdraw = async () => {
    try {
      setLoading(true); // Start loading
      if (withdrawAmount) {
        await DBANK_backend.withdraw(parseFloat(withdrawAmount));
        setWithdrawAmount(""); // Clear the input field
        DBANK_backend.compoundBalance()
        getBalance(); // Refresh the balance


      }
    } catch (error) {
      console.error("Error during withdrawal:", error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  useEffect(() => {
    getBalance();
  }, []);

  return (
    <main>
      <div className="container">
        <img src="/dbank_logo.png" alt="DBank logo" width="100" />
        <h1>
          Current Balance: $<span id="value">{currentValue}</span>
        </h1>
        <div className="divider"></div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await handleDeposit();
            await handleWithdraw();
          }}
        >
          <h2>Amount to Top Up</h2>
          <input
            id="input-amount"
            type="number"
            step="0.01"
            min="0"
            name="topUp"
            value={topUpAmount}
            onChange={(e) => setTopUpAmount(e.target.value)}
          />
          <h2>Amount to Withdraw</h2>
          <input
            id="withdrawal-amount"
            type="number"
            name="withdraw"
            step="0.01"
            min="0"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
          />
          <button id="submit-btn" type="submit" disabled={loading}>
            {loading ? "Processing..." : "Finalise Transaction"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default App;