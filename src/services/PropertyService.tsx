import axiosInstance from '../lib/axios';
import { ApiResponse } from '../types/auth';

const FetchAllProperties = async (
  params?: QueryParams
): Promise<ApiResponse<propertyResponse>> => {
  const response = await axiosInstance.get<ApiResponse<propertyResponse>>(
    `/properties/platform`,
    { params }
  );

  return response.data;
};

export const PropertyService = {
  FetchAllProperties,
};
