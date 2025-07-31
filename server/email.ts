import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

// Validate SendGrid API key format for additional security
const apiKey = process.env.SENDGRID_API_KEY;
if (!apiKey.startsWith('SG.') && process.env.NODE_ENV === 'production') {
  console.warn('Warning: SendGrid API key may not be in the correct format');
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface BookingEmailParams {
  contactName: string;
  email: string;
  phone: string;
  organization?: string | null;
  eventType: string;
  eventDate: string;
  location: string;
  expectedAttendance?: number | null;
  startTime?: string | null;
  duration?: string | null;
  budgetRange?: string | null;
  specialRequests?: string | null;
}

import { sanitizeInput, sanitizePhone, isValidEmail } from './security';

export async function sendBookingNotification(booking: BookingEmailParams): Promise<boolean> {
  try {
    // Validate email format
    if (!isValidEmail(booking.email)) {
      console.error('Invalid email format:', booking.email);
      return false;
    }

    // Sanitize all inputs for security
    const sanitizedBooking = {
      contactName: sanitizeInput(booking.contactName),
      email: sanitizeInput(booking.email, 254), // Email max length
      phone: sanitizePhone(booking.phone),
      organization: sanitizeInput(booking.organization),
      eventType: sanitizeInput(booking.eventType),
      eventDate: sanitizeInput(booking.eventDate),
      location: sanitizeInput(booking.location),
      expectedAttendance: booking.expectedAttendance ? Math.max(0, Math.min(1000000, booking.expectedAttendance)) : null,
      startTime: sanitizeInput(booking.startTime),
      duration: sanitizeInput(booking.duration),
      budgetRange: sanitizeInput(booking.budgetRange),
      specialRequests: sanitizeInput(booking.specialRequests, 2000), // Allow longer special requests
    };
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9f9f9; padding: 20px;">
        <div style="background-color: #8B4513; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">New Booking Inquiry</h1>
          <p style="margin: 5px 0 0 0; font-size: 16px;">Kentay Cowboy Performance Request</p>
        </div>
        
        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px;">
          <h2 style="color: #8B4513; margin-top: 0;">Contact Information</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513; width: 30%;">Name:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.contactName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Email:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Phone:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.phone}</td>
            </tr>
            ${sanitizedBooking.organization ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Organization:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.organization}</td>
            </tr>
            ` : ''}
          </table>

          <h2 style="color: #8B4513; margin-top: 30px;">Event Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513; width: 30%;">Event Type:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.eventType}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Date:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.eventDate}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Location:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.location}</td>
            </tr>
            ${sanitizedBooking.expectedAttendance ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Expected Attendees:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.expectedAttendance}</td>
            </tr>
            ` : ''}
            ${sanitizedBooking.startTime ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Start Time:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.startTime}</td>
            </tr>
            ` : ''}
            ${sanitizedBooking.duration ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Duration:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.duration}</td>
            </tr>
            ` : ''}
            ${sanitizedBooking.budgetRange ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Budget Range:</td>
              <td style="padding: 8px 0;">${sanitizedBooking.budgetRange}</td>
            </tr>
            ` : ''}
          </table>

          ${sanitizedBooking.specialRequests ? `
          <h2 style="color: #8B4513; margin-top: 30px;">Special Requests</h2>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 10px;">
            <p style="margin: 0; line-height: 1.6;">${sanitizedBooking.specialRequests}</p>
          </div>
          ` : ''}

          <div style="margin-top: 30px; padding: 20px; background-color: #e8f4f8; border-radius: 5px;">
            <p style="margin: 0; font-size: 14px; color: #666;">
              <strong>Next Steps:</strong> Reply to this email or contact ${sanitizedBooking.contactName} directly at ${sanitizedBooking.email} or ${sanitizedBooking.phone} to discuss availability and pricing.
            </p>
          </div>
        </div>
      </div>
    `;

    const emailText = `
New Booking Inquiry for Kentay Cowboy

Contact Information:
- Name: ${sanitizedBooking.contactName}
- Email: ${sanitizedBooking.email}
- Phone: ${sanitizedBooking.phone}
${sanitizedBooking.organization ? `- Organization: ${sanitizedBooking.organization}` : ''}

Event Details:
- Event Type: ${sanitizedBooking.eventType}
- Date: ${sanitizedBooking.eventDate}
- Location: ${sanitizedBooking.location}
${sanitizedBooking.expectedAttendance ? `- Expected Attendees: ${sanitizedBooking.expectedAttendance}` : ''}
${sanitizedBooking.startTime ? `- Start Time: ${sanitizedBooking.startTime}` : ''}
${sanitizedBooking.duration ? `- Duration: ${sanitizedBooking.duration}` : ''}
${sanitizedBooking.budgetRange ? `- Budget Range: ${sanitizedBooking.budgetRange}` : ''}

${sanitizedBooking.specialRequests ? `Special Requests:\n${sanitizedBooking.specialRequests}` : ''}

Next Steps: Reply to this email or contact ${sanitizedBooking.contactName} directly at ${sanitizedBooking.email} or ${sanitizedBooking.phone} to discuss availability and pricing.
    `;

    await mailService.send({
      to: 'kentaybooking07@gmail.com',
      from: 'noreply@kentaycowboy.com', // You may need to verify this domain in SendGrid
      subject: `New Booking Inquiry: ${sanitizedBooking.eventType} - ${sanitizedBooking.eventDate}`,
      text: emailText,
      html: emailHtml,
      replyTo: sanitizedBooking.email,
    });

    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}