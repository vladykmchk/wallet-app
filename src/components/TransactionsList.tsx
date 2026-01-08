import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faShoppingCart,
  faArrowUp,
  faStore,
  faBox,
  faCoffee,
  faGasPump,
  faTv,
  faLaptop,
  faCar,
  faChevronRight,
  faMobile,
} from "@fortawesome/free-solid-svg-icons";
import { Transaction } from "../types";
import { formatTransactionDate } from "../utils/dateFormatter";
import { getTodayPoints } from "../utils/pointsCalculator";
import walletData from "../data/transactions.json";
import "./TransactionsList.css";

const iconMap: Record<string, any> = {
  "shopping-cart": faShoppingCart,
  "arrow-up": faArrowUp,
  store: faStore,
  box: faBox,
  coffee: faCoffee,
  "gas-pump": faGasPump,
  tv: faTv,
  laptop: faLaptop,
  car: faCar,
  mobile: faMobile,
};

const getIconForTransaction = (name: string, defaultIcon: string): any => {
  const nameLower = name.toLowerCase();
  if (nameLower.includes("apple")) {
    return faMobile;
  }
  return iconMap[defaultIcon] || iconMap["shopping-cart"];
};

function getColorForTransaction(
  transactionId: string,
  isPayment: boolean = false
): string | string[] {
  if (isPayment) {
    return ["#fbbf24", "#f97316", "#a855f7"];
  }
  const colors = [
    "#1a1a2e",
    "#16213e",
    "#0f3460",
    "#533483",
    "#2d3561",
    "#1e3a5f",
    "#2c3e50",
    "#34495e",
  ];

  const hash = transactionId
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
}

function TransactionsList() {
  const navigate = useNavigate();
  const data = walletData as {
    cardLimit: number;
    cardBalance: number;
    transactions: Transaction[];
  };

  const [cardBalance] = useState(() => {
    return Math.random() * data.cardLimit;
  });

  const available = data.cardLimit - cardBalance;
  const todayPoints = getTodayPoints();
  const latestTransactions = data.transactions.slice(0, 10);

  const handleTransactionClick = (transaction: Transaction) => {
    navigate(`/transaction/${transaction.id}`);
  };

  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "long",
  });

  return (
    <div className="transactions-list">
      <div className="summary-grid">
        <div className="card-balance-block">
          <div className="balance-label">Card Balance</div>
          <div className="balance-amount">${cardBalance.toFixed(2)}</div>
          <div className="available-credit">
            ${available.toFixed(2)} Available
          </div>
        </div>

        <div className="payment-due-block">
          <div className="payment-due-content">
            <div className="payment-due-title">No Payment Due</div>
            <div className="payment-due-message">
              You've paid your {currentMonth} balance.
            </div>
          </div>
          <div className="check-icon-circle">
            <FontAwesomeIcon icon={faCheck} className="check-icon" />
          </div>
        </div>

        <div className="daily-points-block">
          <div className="points-label">Daily Points</div>
          <div className="points-value">{todayPoints}</div>
        </div>
      </div>

      <h2 className="section-title">Latest Transactions</h2>
      <div className="latest-transactions-block">
        <div className="transactions">
          {latestTransactions.map((transaction) => {
            const icon = getIconForTransaction(
              transaction.name,
              transaction.icon
            );
            const isPayment = transaction.type === "Payment";
            const bgColorOrGradient = getColorForTransaction(
              transaction.id,
              isPayment
            );
            const formattedDate = formatTransactionDate(transaction.date);
            const cashbackPercent = (transaction.id.charCodeAt(0) % 5) + 1;

            const iconStyle = Array.isArray(bgColorOrGradient)
              ? {
                  background: `linear-gradient(135deg, ${bgColorOrGradient[0]} 0%, ${bgColorOrGradient[1]} 50%, ${bgColorOrGradient[2]} 100%)`,
                }
              : { backgroundColor: bgColorOrGradient as string };

            return (
              <div
                key={transaction.id}
                className="transaction-item"
                onClick={() => handleTransactionClick(transaction)}
              >
                <div className="transaction-icon" style={iconStyle}>
                  <FontAwesomeIcon icon={icon} />
                </div>
                <div className="transaction-content">
                  <div className="transaction-name">{transaction.name}</div>
                  <div className="transaction-description">
                    {transaction.pending && "Pending - "}
                    {transaction.description}
                  </div>
                  <div className="transaction-footer">
                    {transaction.authorizedUser ? (
                      <span className="transaction-meta">
                        {transaction.authorizedUser} - {formattedDate}
                      </span>
                    ) : (
                      <span className="transaction-meta">{formattedDate}</span>
                    )}
                  </div>
                </div>
                <div className="transaction-right">
                  <div className="transaction-amount-wrapper">
                    <span
                      className={`transaction-amount ${
                        isPayment ? "payment" : "credit"
                      }`}
                    >
                      {isPayment ? "+" : ""}${transaction.amount.toFixed(2)}
                    </span>
                    {!isPayment && (
                      <div className="cashback-percent">{cashbackPercent}%</div>
                    )}
                  </div>
                  <FontAwesomeIcon
                    icon={faChevronRight}
                    className="arrow-icon"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default TransactionsList;
