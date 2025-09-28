import axios from "axios";
import { dispatchAuthEvent } from "../event-emitter/EventEmitter";
import { LOGIN_ROUTE, UNAUTHORIZED_ACCESS } from "../../constants";

const apiService = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true,
})

apiService.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            dispatchAuthEvent(UNAUTHORIZED_ACCESS, error);
            window.location.href = LOGIN_ROUTE;
        }
        return Promise.reject(error);
    }
)

export default apiService;