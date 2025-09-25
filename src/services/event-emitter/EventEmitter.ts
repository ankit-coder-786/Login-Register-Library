
export const dispatchAuthEvent = (eventName:any, detail:any) => {
    document.dispatchEvent(new CustomEvent(eventName, {detail}));
}