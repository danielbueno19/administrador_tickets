import { ticket_qr_url } from '../urls';
import { getToken, updateToken, isLoggedIn, login } from '../../config/KeycloakService';

export const getTicketQrCode = async (ticketId) => {
  return new Promise((resolve, reject) => {
    updateToken(async () => {
      try {
        if (!isLoggedIn()) {
          login();
          return;
        }
        const token = getToken();
        
        const response = await fetch(`${ticket_qr_url}/${ticketId}/qr-codes`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch QR code');
        }

        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);
        resolve(imageUrl);
      } catch (error) {
        console.error('QR Code Error:', error);
        reject(error);
      }
    });
  });
};
