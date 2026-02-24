import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface BookingRequest {
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  treatment: string;
  date: string;
  time: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { clientName, clientPhone, clientEmail, treatment, date, time }: BookingRequest = await req.json();

    // Validate required fields
    if (!clientName || !clientPhone || !treatment || !date || !time) {
      throw new Error("Missing required fields");
    }

    console.log("Sending booking email for:", { clientName, treatment, date, time });

    // Send email to therapist
    const therapistEmail = await resend.emails.send({
      from: "Elegant Brows <onboarding@resend.dev>",
      to: ["pdut61@gmail.com"],
      subject: `תור חדש - ${clientName}`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333; border-bottom: 2px solid #d4a373; padding-bottom: 10px;">הזמנת תור חדשה</h1>
          
          <div style="background: #f9f6f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #d4a373; margin-top: 0;">פרטי הלקוחה:</h2>
            <p style="margin: 10px 0;"><strong>שם:</strong> ${clientName}</p>
            <p style="margin: 10px 0;"><strong>טלפון:</strong> ${clientPhone}</p>
            ${clientEmail ? `<p style="margin: 10px 0;"><strong>אימייל:</strong> ${clientEmail}</p>` : ""}
          </div>
          
          <div style="background: #f9f6f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #d4a373; margin-top: 0;">פרטי התור:</h2>
            <p style="margin: 10px 0;"><strong>סוג טיפול:</strong> ${treatment}</p>
            <p style="margin: 10px 0;"><strong>תאריך:</strong> ${date}</p>
            <p style="margin: 10px 0;"><strong>שעה:</strong> ${time}</p>
          </div>
          
          <p style="color: #666; font-size: 14px;">יש ליצור קשר עם הלקוחה לאישור התור.</p>
        </div>
      `,
    });

    console.log("Therapist email sent:", therapistEmail);

    // Send confirmation email to client if email provided
    if (clientEmail) {
      const clientConfirmation = await resend.emails.send({
        from: "Elegant Brows <onboarding@resend.dev>",
        to: [clientEmail],
        subject: "אישור קבלת בקשת התור - Elegant Brows",
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #333; text-align: center;">תודה על פנייתך!</h1>
            
            <div style="background: #f9f6f2; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
              <p style="font-size: 18px; color: #333;">
                שלום ${clientName},
              </p>
              <p style="color: #666;">
                קיבלנו את בקשתך לקביעת תור.
              </p>
            </div>
            
            <div style="background: #fff; border: 1px solid #e0d5c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h2 style="color: #d4a373; margin-top: 0;">פרטי הבקשה:</h2>
              <p style="margin: 10px 0;"><strong>סוג טיפול:</strong> ${treatment}</p>
              <p style="margin: 10px 0;"><strong>תאריך מבוקש:</strong> ${date}</p>
              <p style="margin: 10px 0;"><strong>שעה מבוקשת:</strong> ${time}</p>
            </div>
            
            <p style="text-align: center; color: #666;">
              ניצור איתך קשר בהקדם לאישור סופי של התור.
            </p>
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0d5c7;">
              <p style="color: #d4a373; font-weight: bold;">Elegant Brows</p>
              <p style="color: #999; font-size: 12px;">עיצוב גבות מקצועי</p>
            </div>
          </div>
        `,
      });

      console.log("Client confirmation email sent:", clientConfirmation);
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-booking-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
