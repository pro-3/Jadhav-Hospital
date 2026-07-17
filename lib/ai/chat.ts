export type ChatRole = "user" | "model";

export type ChatMessage = {
  role: ChatRole;
  text: string;
};

export type ChatResponse = {
  reply: string;
  showAppointmentButton: boolean;
  showCallButton: boolean;
  showMapButton: boolean;
};

export const MAX_MESSAGE_LENGTH = 1_500;
export const MAX_HISTORY_MESSAGES = 20;

const appointmentPattern = /\b(appointment|book(?:ing)?|consult(?:ation)?|meet (?:a |the )?doctor|fever|when can i visit)\b/i;
const callPattern = /\b(emergency|call (?:the )?hospital|phone number|ambulance|urgent)\b/i;
const mapPattern = /\b(location|address|directions?|google maps?)\b/i;

export function getActionFlags(message: string) {
  return {
    showAppointmentButton: appointmentPattern.test(message),
    showCallButton: callPattern.test(message),
    showMapButton: mapPattern.test(message),
  };
}
