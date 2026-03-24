import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getRequests, updateRequestStatus } from '../services/requestService';
import RequestTable from '../components/RequestTable';
import RequestFilters from '../components/RequestFilters';
import useAuth from '../hooks/useAuth';

const RequestListPage = () => {
  const [requests, setRequests] = useState([]);
  const [filters, setFilters] = useState({ status: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchRequests = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getRequests(filters);
      setRequests(data);
    } catch {
      setError('Failed to load requests from the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, [filters]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateRequestStatus(id, status);
      fetchRequests(); // Refresh after update
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>All Requests</h2>
          <p style={{color: 'var(--text-muted)', marginTop: '0.25rem'}}>Manage and track your operational requests</p>
        </div>
        {user?.role !== 'Manager' && (
          <Link to="/requests/create" className="btn-primary">
            <span style={{marginRight: '0.5rem', fontSize: '1.25rem'}}>+</span> New Request
          </Link>
        )}
      </div>

      <RequestFilters filters={filters} onChange={setFilters} />

      {loading && <p style={{textAlign: 'center', padding: '2rem', color: 'var(--text-muted)'}}>Loading requests...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <RequestTable
          requests={requests}
          isManager={user?.role === 'Manager'}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
};

export default RequestListPage;
