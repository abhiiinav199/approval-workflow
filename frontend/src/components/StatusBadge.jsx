const STATUS_COLORS = {
  Pending: { bg: '#fef3c7', text: '#d97706' },
  Approved: { bg: '#d1fae5', text: '#059669' },
  Rejected: { bg: '#fee2e2', text: '#dc2626' },
};

const StatusBadge = ({ status }) => {
  const colors = STATUS_COLORS[status] || { bg: '#f1f5f9', text: '#475569' };
  return (
    <span
      className="status-badge"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
