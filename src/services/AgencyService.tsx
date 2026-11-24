import axiosInstance from '../lib/axios';
import { ApiResponse } from '../types/auth';

const FetchAgencies = async (
  params?: QueryParams
): Promise<ApiResponse<AgencyResponse>> => {
  const response = await axiosInstance.get<ApiResponse<AgencyResponse>>(
    `/agencies/platform`,
    { params }
  );

  return response.data;
};

const CreateAgency = async (
  payload: FormData
): Promise<ApiResponse<AgencyResponse>> => {
  const response = await axiosInstance.post('/agencies', payload);

  return response.data;
};

export const AgencyService = {
  FetchAgencies,
  CreateAgency,
};
