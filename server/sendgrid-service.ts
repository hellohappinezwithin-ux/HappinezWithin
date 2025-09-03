import sgMail from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.error('SENDGRID_API_KEY environment variable is not set');
  throw new Error('SENDGRID_API_KEY environment variable is required');
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.error('SendGrid API key not configured');
      return false;
    }

    const msg: any = {
      to: params.to,
      from: params.from,
      subject: params.subject,
    };

    if (params.html) {
      msg.html = params.html;
    }
    if (params.text) {
      msg.text = params.text;
    }

    // Ensure we use the verified Gmail sender address
    if (params.from.includes('happinezwithin') && !params.from.includes('gmail.com')) {
      msg.from = 'noreply.happinezwithin@gmail.com';
    }
    
    console.log('📧 Attempting to send email:');
    console.log('  To:', params.to);
    console.log('  From:', msg.from);
    console.log('  Subject:', params.subject);
    
    // For debugging delivery issues, let's try with minimal content first
    const testMsg = {
      to: params.to,
      from: msg.from,
      subject: `Test: ${params.subject}`,
      text: `This is a test email to verify delivery.\n\nOriginal subject: ${params.subject}\nTo: ${params.to}\nFrom: ${msg.from}`,
      html: `<p>This is a test email to verify delivery.</p><p><strong>Original subject:</strong> ${params.subject}</p><p><strong>To:</strong> ${params.to}</p><p><strong>From:</strong> ${msg.from}</p>`
    };
    
    console.log('🧪 Sending simplified test email first...');
    const testResult = await sgMail.send(testMsg);
    console.log('✅ Test email SendGrid response:', testResult[0].statusCode);
    
    // Also send the original email
    const result = await sgMail.send(msg);
    console.log('✅ Original email SendGrid response:', result[0].statusCode);
    console.log('📬 Emails sent to:', params.to);
    
    // Log message IDs for tracking
    if (testResult[0].headers && testResult[0].headers['x-message-id']) {
      console.log('📨 Test Message ID:', testResult[0].headers['x-message-id']);
    }
    if (result[0].headers && result[0].headers['x-message-id']) {
      console.log('📨 Original Message ID:', result[0].headers['x-message-id']);
    }

    return true;
  } catch (error: any) {
    console.error('🚨 SendGrid email error:', error);
    
    if (error.code === 403) {
      console.error('🔒 SENDER NOT VERIFIED: Your email address needs verification in SendGrid');
      console.error('📝 Steps to fix:');
      console.error('   1. Go to SendGrid Dashboard → Settings → Sender Authentication');
      console.error('   2. Click "Single Sender Verification"');
      console.error('   3. Add noreply.happinezwithin@gmail.com');
      console.error('   4. Check Gmail and verify the email');
    } else if (error.code === 429) {
      console.error('⚠️  RATE LIMIT: Too many emails sent. Wait before trying again.');
    } else if (error.response?.body?.errors) {
      console.error('📋 SendGrid Error Details:', error.response.body.errors);
    }
    
    return false;
  }
}

export function generateWebinarWelcomeEmail(fullName: string, email: string) {
  const subject = 'Welcome to Happinez Within - Free Chakra Healing Webinar!';
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to Happinez Within!</h1>
        <p style="color: #f0f0f0; margin: 10px 0 0 0; font-size: 16px;">Your Free Chakra Healing Journey Begins</p>
      </div>
      
      <div style="background: white; padding: 40px; border: 1px solid #e0e0e0; border-radius: 0 0 10px 10px;">
        <h2 style="color: #333; margin-bottom: 20px;">Dear ${fullName},</h2>
        
        <p style="color: #555; line-height: 1.6; margin-bottom: 20px;">
          Thank you for registering for our <strong>Free Introductory Webinar on Chakra Healing</strong>! 
          We're excited to have you join us on this transformative journey.
        </p>
        
        <div style="background: #f8f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #667eea; margin-top: 0;">What to Expect:</h3>
          <ul style="color: #555; line-height: 1.8; padding-left: 20px;">
            <li>50-minute comprehensive awareness session</li>
            <li>Introduction to the 7 chakras and their healing properties</li>
            <li>Practical techniques you can apply immediately</li>
            <li>Live Q&A session with Tushar Mehta</li>
            <li>Special offers on advanced healing programs</li>
          </ul>
        </div>
        
        <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #856404; margin-top: 0;">📅 Webinar Details:</h3>
          <p style="color: #856404; margin-bottom: 10px;"><strong>Date & Time:</strong> We'll send you the exact schedule 24 hours before the session</p>
          <p style="color: #856404; margin-bottom: 10px;"><strong>Platform:</strong> Zoom (link will be provided)</p>
          <p style="color: #856404; margin-bottom: 0;"><strong>Duration:</strong> 50 minutes + Q&A</p>
        </div>
        
        <h3 style="color: #333; margin-top: 30px;">Next Steps:</h3>
        <ol style="color: #555; line-height: 1.8; padding-left: 20px;">
          <li>Watch for our confirmation email with webinar link (sent 24 hours before)</li>
          <li>Prepare any questions you'd like to ask during the session</li>
          <li>Find a quiet space where you can focus and participate</li>
        </ol>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://happinezwithin.com" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">Visit Our Website</a>
        </div>
        
        <p style="color: #777; font-size: 14px; margin-top: 30px; text-align: center; border-top: 1px solid #e0e0e0; padding-top: 20px;">
          If you have any questions, feel free to reply to this email or contact us.<br>
          We look forward to seeing you at the webinar!<br><br>
          <strong>Warm regards,</strong><br>
          <strong>Tushar Mehta & The Happinez Within Team</strong>
        </p>
      </div>
    </div>
  `;

  const text = `
    Dear ${fullName},

    Thank you for registering for our Free Introductory Webinar on Chakra Healing!

    What to Expect:
    - 50-minute comprehensive awareness session
    - Introduction to the 7 chakras and their healing properties
    - Practical techniques you can apply immediately
    - Live Q&A session with Tushar Mehta
    - Special offers on advanced healing programs

    We'll send you the webinar link 24 hours before the session.

    Best regards,
    Tushar Mehta & The Happinez Within Team
  `;

  return {
    subject,
    html,
    text
  };
}

export function generatePersonalizedConsultancyEmail(fullName: string, email: string, concernCategory: string) {
  const templates = {
    'relationship': {
      subject: 'Thank You for Sharing – Let\'s Heal Relationships Together 💞',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)',
      icon: '💞',
      focus_areas: [
        'Improving communication & trust',
        'Healing emotional disconnect', 
        'Managing conflicts with maturity',
        'Building stronger emotional support'
      ],
      message: 'Thank you for opening up about your relationship challenges. We truly value the trust you\'ve placed in us. At Happinez Within, we understand how important healthy bonds are – whether with a partner, family, or friends.'
    },
    'parenting': {
      subject: 'Thank You for Sharing – Let\'s Strengthen Parenting Together 🌱',
      gradient: 'linear-gradient(135deg, #a8e6cf 0%, #dcedc8 50%, #f8bbd9 100%)',
      icon: '🌱',
      focus_areas: [
        'Managing screen time effectively',
        'Supporting your child\'s studies with ease',
        'Building emotional bonding with your child',
        'Encouraging discipline with love and care'
      ],
      message: 'We\'re grateful that you chose to share your parenting concerns with us. At Happinez Within, we know parenting is both beautiful and challenging – and you don\'t have to face it alone.'
    },
    'mental-awareness': {
      subject: 'Thank You for Sharing – Your Inner Peace Journey Begins Here 🧘',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      icon: '🧘',
      focus_areas: [
        'Reducing stress & anxiety',
        'Managing overthinking and negative patterns',
        'Building self-confidence',
        'Practicing calming techniques like meditation & affirmations'
      ],
      message: 'Thank you for trusting us with your personal challenges regarding mental awareness. At Happinez Within, we believe true strength lies in balancing the mind, body, and emotions.'
    },
    'work-life-balance': {
      subject: 'Thank You for Sharing – Let\'s Unlock Your Growth & Balance 🌟',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #667eea 100%)',
      icon: '🌟',
      focus_areas: [
        'Tools for time & stress management',
        'Work-life balance strategies',
        'Confidence-building practices',
        'Motivation & clarity to move forward'
      ],
      message: 'We appreciate you sharing your personal and professional growth challenges with us. At Happinez Within, we believe that balance and clarity create the foundation for lasting happiness.'
    },
    'self-growth': {
      subject: 'Thank You for Sharing – Let\'s Unlock Your Growth & Balance 🌟',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #667eea 100%)',
      icon: '🌟',
      focus_areas: [
        'Tools for time & stress management',
        'Work-life balance strategies', 
        'Confidence-building practices',
        'Motivation & clarity to move forward'
      ],
      message: 'We appreciate you sharing your personal and professional growth challenges with us. At Happinez Within, we believe that balance and clarity create the foundation for lasting happiness.'
    }
  };

  const template = templates[concernCategory as keyof typeof templates] || templates['self-growth'];

  const html = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 0 auto; padding: 20px; background: #f8fafc;">
      <!-- Header with Beautiful Gradient -->
      <div style="background: ${template.gradient}; padding: 40px 30px; text-align: center; border-radius: 20px 20px 0 0; position: relative; overflow: hidden;">
        <div style="position: absolute; top: -50px; right: -50px; width: 100px; height: 100px; background: rgba(255,255,255,0.1); border-radius: 50%; opacity: 0.7;"></div>
        <div style="position: absolute; bottom: -30px; left: -30px; width: 80px; height: 80px; background: rgba(255,255,255,0.1); border-radius: 50%; opacity: 0.5;"></div>
        
        <div style="font-size: 60px; margin-bottom: 15px; position: relative; z-index: 2;">${template.icon}</div>
        <h1 style="color: white; margin: 0; font-size: 32px; font-weight: 300; text-shadow: 0 2px 4px rgba(0,0,0,0.1); position: relative; z-index: 2;">Happinez Within</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 18px; font-weight: 300; position: relative; z-index: 2;">Your Personalized Healing Journey</p>
      </div>
      
      <!-- Main Content -->
      <div style="background: white; padding: 50px 40px; border-radius: 0 0 20px 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <h2 style="color: #2d3748; margin-bottom: 25px; font-size: 28px; font-weight: 600;">Dear ${fullName},</h2>
        
        <p style="color: #4a5568; line-height: 1.8; margin-bottom: 30px; font-size: 16px;">
          ${template.message}
        </p>
        
        <!-- Focus Areas Section -->
        <div style="background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); padding: 30px; border-radius: 15px; margin: 30px 0; border-left: 5px solid #667eea;">
          <h3 style="color: #2d3748; margin-top: 0; margin-bottom: 20px; font-size: 22px; display: flex; align-items: center;">
            <span style="background: #667eea; color: white; padding: 8px 12px; border-radius: 50%; margin-right: 15px; font-size: 18px;">✨</span>
            In our upcoming sessions, we'll focus on:
          </h3>
          <ul style="color: #4a5568; line-height: 2; padding-left: 0; list-style: none;">
            ${template.focus_areas.map(area => `
              <li style="margin-bottom: 12px; padding-left: 30px; position: relative;">
                <span style="position: absolute; left: 0; top: 0; color: #667eea; font-weight: bold;">•</span>
                ${area}
              </li>
            `).join('')}
          </ul>
        </div>
        
        <!-- Confidentiality Promise -->
        <div style="background: #fff5f5; border: 2px solid #fed7d7; padding: 25px; border-radius: 12px; margin: 30px 0;">
          <h3 style="color: #c53030; margin-top: 0; margin-bottom: 15px; font-size: 20px; display: flex; align-items: center;">
            <span style="margin-right: 10px; font-size: 24px;">🔒</span>
            Confidentiality Promise
          </h3>
          <p style="color: #742a2a; margin: 0; line-height: 1.6; font-size: 15px;">
            The information you've shared with us is strictly confidential and handled with utmost care. We follow professional practices to ensure your privacy and trust are protected at all times.
          </p>
        </div>
        
        <!-- Next Steps -->
        <div style="background: #f0fff4; padding: 25px; border-radius: 12px; margin: 30px 0; border-left: 4px solid #38a169;">
          <h3 style="color: #276749; margin-top: 0; margin-bottom: 20px; font-size: 20px;">🌟 What Happens Next?</h3>
          <ol style="color: #2f855a; line-height: 1.8; padding-left: 20px; margin: 0;">
            <li style="margin-bottom: 10px;">Our team will review your information and prepare a personalized session plan</li>
            <li style="margin-bottom: 10px;">You'll receive a confirmation call within 24-48 hours to schedule your session</li>
            <li style="margin-bottom: 10px;">We'll send you preparation guidelines to make the most of your consultation</li>
          </ol>
        </div>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 40px 0;">
          <a href="https://happinezwithin.com" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 35px; text-decoration: none; border-radius: 30px; font-weight: 600; display: inline-block; font-size: 16px; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3); transition: all 0.3s ease;">
            🌐 Visit Our Website
          </a>
        </div>
        
        <!-- Contact Information -->
        <div style="background: #f7fafc; padding: 25px; border-radius: 12px; text-align: center; margin-top: 30px;">
          <p style="color: #4a5568; margin: 0 0 10px 0; font-size: 15px;">Have questions before your session?</p>
          <p style="color: #667eea; margin: 0; font-weight: 600;">Reply to this email or contact us directly</p>
        </div>
        
        <!-- Footer -->
        <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 2px solid #e2e8f0;">
          <p style="color: #718096; font-size: 16px; margin-bottom: 15px;">
            We're honored to be part of your healing journey
          </p>
          <p style="color: #2d3748; font-weight: 600; font-size: 18px; margin: 0;">
            With love and light,<br>
            <span style="color: #667eea;">Tushar Mehta & The Happinez Within Team</span>
          </p>
        </div>
      </div>
    </div>
  `;

  const text = `
    Dear ${fullName},

    ${template.message}

    In our upcoming sessions, we'll focus on:
    ${template.focus_areas.map(area => `- ${area}`).join('\n')}

    Confidentiality Promise:
    The information you've shared with us is strictly confidential and handled with utmost care.

    What Happens Next?
    1. Our team will review your information and prepare a personalized session plan
    2. You'll receive a confirmation call within 24-48 hours to schedule your session
    3. We'll send you preparation guidelines to make the most of your consultation

    With love and light,
    Tushar Mehta & The Happinez Within Team
  `;

  return {
    subject: template.subject,
    html,
    text
  };
}