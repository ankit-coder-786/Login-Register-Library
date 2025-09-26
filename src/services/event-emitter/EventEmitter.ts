import apiService from "../api";

export const dispatchAuthEvent = (eventName:any, detail:any) => {
    document.dispatchEvent(new CustomEvent(eventName, {detail}));
}

export const onLogout = () => {
    apiService.post(import.meta.env.VITE_LOGOUT_URL, (response:any)=> {
        
    })
}