const BaseUrl = import.meta.env.VITE_BASE_URL || ''

export const create_event_url = `${BaseUrl}/api/v1/events`;
export const list_event_url = `${BaseUrl}/api/v1/events`;
export const get_event_url = `${BaseUrl}/api/v1/events`;
export const update_event_url = `${BaseUrl}/api/v1/events`;
export const delete_event_url = `${BaseUrl}/api/v1/events`;
export const published_events_url = `${BaseUrl}/api/v1/published-events`;
export const ticket_qr_url = `${BaseUrl}/api/v1/tickets`;
export const purchase_ticket_url = `${BaseUrl}/api/v1/events`;