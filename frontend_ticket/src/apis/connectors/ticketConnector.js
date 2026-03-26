import { apiConnector } from "../apiCaller";
import { purchase_ticket_url } from "../urls";
import KeycloakService from "../../config/KeycloakService";

export const purchaseTicket = async (eventId, ticketTypeId) => {
  const token = KeycloakService.getToken();
  
  return await apiConnector(
    "POST",
    `${purchase_ticket_url}/${eventId}/ticket-types/${ticketTypeId}/tickets`,
    null,
    { Authorization: `Bearer ${token}` }
  );
};
