// Every color in one place: change the brand here and the whole app follows.
export const colors = {
  primary: '#FF5A1F',
  primarySoft: '#FFF0EA',
  background: '#FFFFFF',
  surface: '#F4F4F6',
  text: '#16161A',
  muted: '#6E6E76',
  border: '#E8E8EC',
  success: '#1E9E5A',
  white: '#FFFFFF',
};

export function formatPrice(amount: number): string {
  return `${amount.toFixed(2)} ₾`;
}

export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}
