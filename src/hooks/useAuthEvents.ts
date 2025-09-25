import { useEffect } from "react";

export const useAuthEvents = (eventName: any, callback: any) => {
    useEffect(() => {
        const handler = (e:any) => callback(e.detail);
        document.addEventListener(eventName, handler);
        return () => document.removeEventListener(eventName, handler);
    }, [eventName, callback]);
}