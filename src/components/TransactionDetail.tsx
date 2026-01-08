import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faShoppingCart,
  faArrowUp,
  faStore,
  faBox,
  faCoffee,
  faGasPump,
  faTv,
  faLaptop,
  faCar,
} from '@fortawesome/free-solid-svg-icons';
import { Transaction } from '../types';
import { formatTransactionDate } from '../utils/dateFormatter';
import walletData from '../data/transactions.json';
import './TransactionDetail.css';

// Map icon names to FontAwesome icons
const iconMap: Record<string, any> = {
  'shopping-cart': faShoppingCart,
  'arrow-up': faArrowUp,
  'store': faStore,
  'box': faBox,
  'coffee': faCoffee,
  'gas-pump': faGasPump,
  'tv': faTv,
  'laptop': faLaptop,
  'car': faCar,
};

function getColorForTransaction(transactionId: string): string {
  const colors = [
    '#1a1a2e',
    '#16213e',
    '#0f3460',
    '#533483',
    '#2d3561',
    '#1e3a5f',
    '#2c3e50',
    '#34495e',
  ];
  // Use transaction ID to consistently assign a color
  const hash = transactionId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
}

function TransactionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const data = walletData as { transactions: Transaction[] };
  
  const transaction = data.transactions.find((t) => t.id === id);

  if (!transaction) {
    return (
      <div className="transaction-detail">
        <div className="error-message">Transaction not found</div>
      </div>
    );
  }

  const icon = iconMap[transaction.icon] || iconMap['shopping-cart'];
  const bgColor = getColorForTransaction(transaction.id);
  const isPayment = transaction.type === 'Payment';
  const formattedDate = formatTransactionDate(transaction.date);
  const fullDate = new Date(transaction.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const fullTime = new Date(transaction.date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="transaction-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>

      <div className="detail-header">
        <div
          className="detail-icon"
          style={{ backgroundColor: bgColor }}
        >
          <FontAwesomeIcon icon={icon} />
        </div>
        <div className="detail-title-section">
          <h1 className="detail-title">{transaction.name}</h1>
          <div className="detail-amount-large">
            <span className={isPayment ? 'payment' : 'credit'}>
              {isPayment ? '+' : '-'}${transaction.amount.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="detail-content">
        <div className="detail-section">
          <div className="detail-row">
            <span className="detail-label">Type</span>
            <span className="detail-value">{transaction.type}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Amount</span>
            <span className="detail-value">${transaction.amount.toFixed(2)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Transaction Name</span>
            <span className="detail-value">{transaction.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Description</span>
            <span className="detail-value">{transaction.description}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Date</span>
            <span className="detail-value">{fullDate}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Time</span>
            <span className="detail-value">{fullTime}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Status</span>
            <span className="detail-value">
              {transaction.pending ? (
                <span className="pending-badge">Pending</span>
              ) : (
                <span className="completed-badge">Completed</span>
              )}
            </span>
          </div>
          {transaction.authorizedUser && (
            <div className="detail-row">
              <span className="detail-label">Authorized User</span>
              <span className="detail-value">{transaction.authorizedUser}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TransactionDetail;

