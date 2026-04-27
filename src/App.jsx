import React, { useState } from 'react';
import './App.css';

const Wallet = () => {
  const [balance, setBalance] = useState(100);
  const [creditInput, setCreditInput] = useState('');
  const [withdrawInput, setWithdrawInput] = useState('');
  const [totalCredit, setTotalCredit] = useState('');
  const [totalWithdraw, setTotalWithdraw] = useState('');
  const handleCredit = () => {
    const credit = parseFloat(creditInput);
    if (!isNaN(credit)) {
      setBalance(prev => prev + credit);
      setCreditInput('');
    }
  };
  const handleWithdraw = () => {
    const withdraw = parseFloat(withdrawInput);
    if (!isNaN(withdraw)) {
      if (withdraw > balance) {
        alert('Not enough balance on Account!');
      } else {
        setBalance(prev => prev - withdraw);
        setWithdrawInput('');
      }
    }
  };
  const handleComputeBalance = () => {
    const credit = parseFloat(totalCredit) || 0;
    const withdraw = parseFloat(totalWithdraw) || 0;
    setBalance(credit - withdraw);
  };
  const handleAddBonus = () => setBalance(prev => prev + prev * 0.1);
  const handleCreditFull = () => setBalance(prev => prev + (parseFloat(totalCredit) || 0));
  const handleWithdrawHalf = () => {
    const withdraw = (parseFloat(totalWithdraw) || 0) / 2;
    if (withdraw > balance) alert('Not enough balance on Account!');
    else setBalance(prev => prev - withdraw);
  };
  const handleReset = () => {setBalance(0); setCreditInput(''); setWithdrawInput(''); setTotalCredit(''); setTotalWithdraw('');
  };
  return (
    <div className="wallet">
      <h2>ABC Finance Ltd Banking System</h2>
      <h3>Current  Balance you have: Rwf{balance.toFixed(2)}</h3>
      <div className="input">
        <input type="number"  placeholder="Credit Amount"  value={creditInput}  onChange={e => setCreditInput(e.target.value)} /><br></br><br />
        <button onClick={handleCredit} disabled={!creditInput}>Credit</button><br />

        <input type="number" placeholder="Withdraw Amount"  value={withdrawInput}  onChange={e => setWithdrawInput(e.target.value)} /><br></br><br />
        <button onClick={handleWithdraw} disabled={!withdrawInput || parseFloat(withdrawInput) > balance}
        >Withdraw</button>
      </div>  
      <div className="input">
        <input type="number" placeholder="Total Credit" value={totalCredit} onChange={e => setTotalCredit(e.target.value)} /><br></br><br />
        <input type="number" placeholder="Total Withdraw" value={totalWithdraw} onChange={e => setTotalWithdraw(e.target.value)}/><br></br><br />
        <button onClick={handleComputeBalance}>Generate Balance</button><br /><br />
      </div>
      <div className="actbuttons">
        <button onClick={handleAddBonus}>Add 10% of Bonus</button><br /><br />
        <button onClick={handleCreditFull}>Credit Full Amount of money</button><br /><br />
        <button onClick={handleWithdrawHalf}>Withdraw Half Amount of money</button><br /><br />
        <button onClick={handleReset}>Reset Balance to initial</button>
      </div>
    </div>
  );
};

export default Wallet;
