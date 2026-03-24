import * as requestModel from '../models/requestModel.js';

const VALID_TYPES = ['Leave', 'Expense', 'General'];
const VALID_STATUSES = ['Approved', 'Rejected'];

export const createRequest = async (data, userId) => {
  const { title, description, requestedBy, requestType } = data;

  if (!title || title.trim().length === 0)
    throw { status: 400, message: 'Title is required' };

  if (title.length > 100)
    throw { status: 400, message: 'Title must not exceed 100 characters' };

  if (!description || description.trim().length === 0)
    throw { status: 400, message: 'Description is required' };

  if (!requestedBy || requestedBy.trim().length === 0)
    throw { status: 400, message: 'Requested By is required' };

  if (!VALID_TYPES.includes(requestType))
    throw { status: 400, message: `Request type must be one of: ${VALID_TYPES.join(', ')}` };

  return requestModel.createRequest({ title, description, requestedBy, requestType, userId });
};

export const getRequests = async ({ status, type }) => {
  return requestModel.getRequests({ status, type });
};

export const getRequestById = async (id) => {
  const request = await requestModel.findById(id);
  if (!request) throw { status: 404, message: 'Request not found' };
  return request;
};

export const updateStatus = async (id, status) => {
  if (!VALID_STATUSES.includes(status))
    throw { status: 400, message: `Status must be one of: ${VALID_STATUSES.join(', ')}` };

  const request = await requestModel.findById(id);
  if (!request) throw { status: 404, message: 'Request not found' };

  if (request.status !== 'Pending')
    throw { status: 400, message: 'Request already finalized' };

  return requestModel.updateStatus(id, status);
};
