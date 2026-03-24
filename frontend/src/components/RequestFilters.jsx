const STATUS_OPTIONS = ['', 'Pending', 'Approved', 'Rejected'];
const TYPE_OPTIONS = ['', 'Leave', 'Expense', 'General'];

const RequestFilters = ({ filters, onChange }) => {
  const handleChange = (e) =>
    onChange(prev => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="filters">
      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">All Statuses</option>
        {STATUS_OPTIONS.filter(Boolean).map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select name="type" value={filters.type} onChange={handleChange}>
        <option value="">All Types</option>
        {TYPE_OPTIONS.filter(Boolean).map(t => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </div>
  );
};

export default RequestFilters;
