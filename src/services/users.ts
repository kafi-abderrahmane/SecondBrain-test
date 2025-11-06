import axios from "axios";
import { FetchUsersParams, RandomUserApiResponse } from "@/types";

// export const fetchUsers = async (
//   variables?: FetchUsersParams
// ): Promise<RandomUserApiResponse> => {
//   const response = await axios.get(`https://randomuser.me/api`, {
//     params: variables,
//   });

//   return response.data;
// };

export const fetchUsers = async (
  variables?: FetchUsersParams
): Promise<RandomUserApiResponse> => {
  const response = await axios.get(`/api/users`, {
    params: variables,
  });

  return response.data;
};
