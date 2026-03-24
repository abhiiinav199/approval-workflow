import StatusBadge from './StatusBadge';

const RequestTable = ({ requests, isManager, onStatusUpdate }) => {
  if (requests.length === 0)
    return <p className="empty-state">No requests found. {isManager ? 'Try adjusting your filters.' : 'Try adjusting your filters or create a new request.'}</p>;

  return (
    <div className="table-wrapper">
      <table className="request-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Type</th>
            <th>Requested By</th>
            <th>Status</th>
            {isManager && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td><span style={{color: 'var(--text-muted)'}}>#{req.id.substring(0, 8)}</span></td>
              <td style={{fontWeight: 500, color: 'var(--text-main)'}}>{req.title}</td>
              <td>{req.request_type || req.requestType}</td>
              <td>{req.requested_by || req.requestedBy}</td>
              <td><StatusBadge status={req.status} /></td>
              {isManager && (
                <td>
                  {req.status === 'Pending' ? (
                    <div className="action-buttons">
                      <button
                        className="btn-approve"
                        onClick={() => onStatusUpdate(req.id, 'Approved')}
                        title="Approve Request"
                      >
                        ✓
                      </button>
                      <button
                        className="btn-reject"
                        onClick={() => onStatusUpdate(req.id, 'Rejected')}
                        title="Reject Request"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <span className="finalized">—</span>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestTable;
