import { apiConnector } from '../apiCaller';
import { getToken, updateToken, isLoggedIn, login } from '../../config/KeycloakService';

const BaseUrl = import.meta.env.VITE_BASE_URL || '';
const validate_ticket_url = `${BaseUrl}/api/v1/ticket-validations`;

export const validateTicket = async (id, method) => {
  return new Promise((resolve, reject) => {
    updateToken(async () => {
      try {
        if (!isLoggedIn()) { login(); return; }
        const token = getToken();
        console.log('Sending POST to', validate_ticket_url, { id, method });
        const response = await apiConnector(
          'POST',
          validate_ticket_url,
          { id, method },
          { Authorization: `Bearer ${token}` }
        );
        resolve(response.data);
      } catch (error) {
        reject(error);
      }
    });
  });
};
