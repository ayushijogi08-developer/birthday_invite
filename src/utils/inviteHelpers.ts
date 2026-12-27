import type { InviteConfig } from '../config/invite.config';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function getCountdown(targetIsoDate: string): CountdownState {
  const target = new Date(`${targetIsoDate}T19:00:00+05:30`).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function buildWhatsAppRsvpUrl(params: {
  phone: string;
  guestName: string;
  guestsCount: number;
  attending: 'yes' | 'no';
  note: string;
  config: InviteConfig;
}): string {
  const { phone, guestName, guestsCount, attending, note, config } = params;
  const cleanPhone = phone.replace(/[^\d]/g, '');
  const statusLine =
    attending === 'yes'
      ? `Yes, I'll be there! (${guestsCount} ${guestsCount === 1 ? 'Guest' : 'Guests'})`
      : `Sorry, I won't be able to make it.`;

  const lines = [
    `✨ *RSVP for ${config.celebrant}'s ${config.editionLabel}* ✨`,
    `Name: ${guestName.trim() || 'Guest'}`,
    `Status: ${statusLine}`,
    note.trim() ? `Note: ${note.trim()}` : '',
  ].filter(Boolean);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppShareUrl(
  config: InviteConfig,
  inviteUrl?: string
): string {
  const url =
    inviteUrl ?? (typeof window !== 'undefined' ? window.location.href : '');
  const lines = [
    `✨ *You're Invited to ${config.celebrant}'s ${config.editionLabel}!* ✨`,
    `📅 ${formatDisplayDate(config.date)} • ${config.timeLabel}`,
    `📍 ${config.venueFull}`,
    url ? `\nView invitation: ${url}` : '',
  ].filter(Boolean);

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function downloadCalendarIcs(config: InviteConfig): void {
  const compactDate = config.date.replace(/-/g, '');
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//InviteEngine//Celebration//EN',
    'BEGIN:VEVENT',
    `DTSTART:${compactDate}T190000`,
    `DTEND:${compactDate}T233000`,
    `SUMMARY:${config.celebrant} - ${config.editionLabel}`,
    `DESCRIPTION:${config.tagline} | Hosted by ${config.hosts}`,
    `LOCATION:${config.venueFull}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.firstName.toLowerCase()}-celebration.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
