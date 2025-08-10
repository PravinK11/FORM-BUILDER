import axios from "axios";

const API_BASE = "/api";


export const fetchCategorizeQuestions = () => axios.get(`${API_BASE}/categorize`);
export const fetchClozeQuestions = () => axios.get(`${API_BASE}/cloze`);
export const fetchComprehensionQuestions = () => axios.get(`${API_BASE}/comprehension`);


export const addCategorizeQuestion = (data) => axios.post(`${API_BASE}/categorize`, data);
export const addClozeQuestion = (data) => axios.post(`${API_BASE}/cloze`, data);
export const addComprehensionQuestion = (data) => axios.post(`${API_BASE}/comprehension`, data);
