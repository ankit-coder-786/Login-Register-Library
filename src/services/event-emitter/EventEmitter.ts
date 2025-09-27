import apiService from "../api";

export const dispatchAuthEvent = (eventName:any, detail:any) => {
    document.dispatchEvent(new CustomEvent(eventName, {detail}));
}

// @ts-ignore
export const logoutEvent = () => {
    return apiService.post(import.meta.env.VITE_LOGOUT_URL);
}