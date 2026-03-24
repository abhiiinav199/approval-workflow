import * as requestService from '../services/requestService.js';

export const createRequest = async (req, res, next) => {
  try {
    const request = await requestService.createRequest(req.body, req.user.id);
    res.status(201).json(request);
  } catch (err) {
    next(err);
  }
};

export const getRequests = async (req, res, next) => {
  try {
    const { status, type } = req.query;
    const requests = await requestService.getRequests({ status, type });
    res.status(200).json(requests);
  } catch (err) {
    next(err);
  }
};

export const getRequestById = async (req, res, next) => {
  try {
    const request = await requestService.getRequestById(req.params.id);
    res.status(200).json(request);
  } catch (err) {
    next(err);
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await requestService.updateStatus(id, status);
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};
