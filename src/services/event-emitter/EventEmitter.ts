import apiService from "../api";

export const dispatchAuthEvent = (eventName:any, detail:any) => {
    document.dispatchEvent(new CustomEvent(eventName, {detail}));
}

// @ts-ignore
export const logoutEvent = () => {
    apiService.post(import.meta.env.VITE_LOGOUT_URL, (response: any) => {
        console.log({ response });
    })
}