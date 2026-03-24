import { useNavigate, Link } from 'react-router-dom';
import RequestForm from '../components/RequestForm';
import { createRequest } from '../services/requestService';

const CreateRequestPage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    await createRequest(formData);
    navigate('/requests');
  };

  return (
    <div className="page-container">
      <div className="page-header">
         <div>
          <Link to="/requests" style={{display: 'inline-flex', alignItems: 'center', marginBottom: '1rem', fontSize: '0.875rem'}}>
            <span style={{marginRight: '0.25rem'}}>←</span> Back to requests
          </Link>
          <h2>Create New Request</h2>
         </div>
      </div>
      <RequestForm onSubmit={handleSubmit} />
    </div>
  );
};

export default CreateRequestPage;
