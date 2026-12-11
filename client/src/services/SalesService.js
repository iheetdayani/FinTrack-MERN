import axios from "axios";

const API_URL="http://localhost:5000/api/Sales";
export const createSales=async(Sales)=>{
  const response=await axios.post(API_URL,Sales);
  return response.data;
}

export const GetAllSales=async()=>{
  const response=await axios.get(API_URL);
  return response.data;
}

export const GetAllSalesById=async(id)=>{
  const response=await axios.get(`${API_URL}/${id}`);
  return response.data;
}
export const DeleteSales=async(id)=>{
  const response=await axios.delete(`${API_URL}/${id}`);
  return response.data;
}
export const UpdateSales=async(id,SALES)=>{
  const response=await axios.put(`${API_URL}/${id}`,SALES);
  return response.data;
}