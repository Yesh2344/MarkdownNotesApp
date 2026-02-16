# Minor edit
import axios from 'axios';
import { NOTES_API } from './config';

const notesApi = axios.create({
  baseURL: NOTES_API,
});

export const getNotes = async () => {
  try {
    const response = await notesApi.get('/');
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const createNote = async (note) => {
  try {
    const response = await notesApi.post('/', note);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getNote = async (id) => {
  try {
    const response = await notesApi.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const updateNote = async (id, note) => {
  try {
    const response = await notesApi.put(`/${id}`, note);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteNote = async (id) => {
  try {
    await notesApi.delete(`/${id}`);
  } catch (error) {
    console.error(error);
    throw error;
  }
};