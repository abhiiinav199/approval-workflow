import { useState } from 'react';

const INITIAL_STATE = {
  title: '', description: '', requestedBy: '', requestType: 'Leave'
};

const RequestForm = ({ onSubmit }) => {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (form.title.length > 100) errs.title = 'Title must not exceed 100 characters';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.requestedBy.trim()) errs.requestedBy = 'Requested By is required';
    return errs;
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setErrors({ api: err.response?.data?.message || 'Submission failed' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="request-form" onSubmit={handleSubmit} noValidate>
      {errors.api && <p className="error">{errors.api}</p>}

      <div className="form-group">
        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Annual Leave Request" />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea name="description" rows={4} value={form.description} onChange={handleChange} placeholder="Provide details about your request..." />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label>Requested By</label>
        <input name="requestedBy" value={form.requestedBy} onChange={handleChange} placeholder="Your name" />
        {errors.requestedBy && <span className="field-error">{errors.requestedBy}</span>}
      </div>

      <div className="form-group">
        <label>Request Type</label>
        <select name="requestType" value={form.requestType} onChange={handleChange}>
          <option value="Leave">Leave</option>
          <option value="Expense">Expense</option>
          <option value="General">General</option>
        </select>
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
};

export default RequestForm;
