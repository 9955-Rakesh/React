import axios from 'axios';

 export const axiosInstance = axios.create({
    baseURL:"https://fakestoreapi.com",
});


// two interceptors are there one for response and another for request

axiosInstance.interceptors.response.use(
    (response) => {
        console.log(response);
        return response;
    },
    (error) => {
        console.log(error);
        
    }
);


// axiosInstance.interceptors.request.use(
//     () => {},
//     () => {}
// );