import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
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

export async function sendBookingNotification(booking: BookingEmailParams): Promise<boolean> {
  try {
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
              <td style="padding: 8px 0;">${booking.contactName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Email:</td>
              <td style="padding: 8px 0;">${booking.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Phone:</td>
              <td style="padding: 8px 0;">${booking.phone}</td>
            </tr>
            ${booking.organization ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Organization:</td>
              <td style="padding: 8px 0;">${booking.organization}</td>
            </tr>
            ` : ''}
          </table>

          <h2 style="color: #8B4513; margin-top: 30px;">Event Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513; width: 30%;">Event Type:</td>
              <td style="padding: 8px 0;">${booking.eventType}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Date:</td>
              <td style="padding: 8px 0;">${booking.eventDate}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Location:</td>
              <td style="padding: 8px 0;">${booking.location}</td>
            </tr>
            ${booking.expectedAttendance ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Expected Attendees:</td>
              <td style="padding: 8px 0;">${booking.expectedAttendance}</td>
            </tr>
            ` : ''}
            ${booking.startTime ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Start Time:</td>
              <td style="padding: 8px 0;">${booking.startTime}</td>
            </tr>
            ` : ''}
            ${booking.duration ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Duration:</td>
              <td style="padding: 8px 0;">${booking.duration}</td>
            </tr>
            ` : ''}
            ${booking.budgetRange ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #8B4513;">Budget Range:</td>
              <td style="padding: 8px 0;">${booking.budgetRange}</td>
            </tr>
            ` : ''}
          </table>

          ${booking.specialRequests ? `
          <h2 style="color: #8B4513; margin-top: 30px;">Special Requests</h2>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 10px;">
            <p style="margin: 0; line-height: 1.6;">${booking.specialRequests}</p>
          </div>
          ` : ''}

          <div style="margin-top: 30px; padding: 20px; background-color: #e8f4f8; border-radius: 5px;">
            <p style="margin: 0; font-size: 14px; color: #666;">
              <strong>Next Steps:</strong> Reply to this email or contact ${booking.contactName} directly at ${booking.email} or ${booking.phone} to discuss availability and pricing.
            </p>
          </div>
        </div>
      </div>
    `;

    const emailText = `
New Booking Inquiry for Kentay Cowboy

Contact Information:
- Name: ${booking.contactName}
- Email: ${booking.email}
- Phone: ${booking.phone}
${booking.organization ? `- Organization: ${booking.organization}` : ''}

Event Details:
- Event Type: ${booking.eventType}
- Date: ${booking.eventDate}
- Location: ${booking.location}
${booking.expectedAttendance ? `- Expected Attendees: ${booking.expectedAttendance}` : ''}
${booking.startTime ? `- Start Time: ${booking.startTime}` : ''}
${booking.duration ? `- Duration: ${booking.duration}` : ''}
${booking.budgetRange ? `- Budget Range: ${booking.budgetRange}` : ''}

${booking.specialRequests ? `Special Requests:\n${booking.specialRequests}` : ''}

Next Steps: Reply to this email or contact ${booking.contactName} directly at ${booking.email} or ${booking.phone} to discuss availability and pricing.
    `;

    await mailService.send({
      to: 'kentaybooking07@gmail.com',
      from: 'noreply@kentaycowboy.com', // You may need to verify this domain in SendGrid
      subject: `New Booking Inquiry: ${booking.eventType} - ${booking.eventDate}`,
      text: emailText,
      html: emailHtml,
      replyTo: booking.email,
    });

    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}