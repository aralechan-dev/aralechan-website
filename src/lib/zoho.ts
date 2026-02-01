// Zoho Mail API Integration
export const zohoConfig = {
  CLIENT_ID: process.env.ZOHO_CLIENT_ID || '1000.I4Z9FJRRZMX7F2P8IE7REPNYAVFZUS',
  CLIENT_SECRET: process.env.ZOHO_CLIENT_SECRET || '98aea3d3324d5272b90e1821bb7a5806a2763dddb4',
  OAUTH_TOKEN: process.env.ZOHO_OAUTH_TOKEN || 'e7278d11b56d5475ec8c07f75b1269a0127a3f6e60',
  EMAIL: process.env.ZOHO_EMAIL || 'signup@aralechan.com',
  BASE_URL: 'https://mail.zoho.com/api/accounts'
};

export async function testZohoConnection(): Promise<boolean> {
  try {
    const accountId = '716403000000000';
    const response = await fetch(
      `${zohoConfig.BASE_URL}/${accountId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Zoho-oauthtoken ${zohoConfig.OAUTH_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return response.ok;
  } catch (error) {
    console.error('Zoho connection test failed:', error);
    return false;
  }
}

export async function sendEmailViaZoho(
  to: string,
  subject: string,
  body: string,
  fromEmail: string = zohoConfig.EMAIL
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    const accountId = '716403000000000';
    const response = await fetch(
      `${zohoConfig.BASE_URL}/${accountId}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Zoho-oauthtoken ${zohoConfig.OAUTH_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fromAddress: fromEmail,
          toAddress: to,
          subject: subject,
          textBody: body,
          htmlBody: `<p>${body.replace(/\n/g, '<br>')}</p>`
        })
      }
    );

    if (!response.ok) {
      const error = await response.text();
      return { 
        success: false, 
        error: `Zoho API error: ${response.status} - ${error}` 
      };
    }

    const data = await response.json();
    return { 
      success: true, 
      messageId: data.data?.messageId 
    };
  } catch (error) {
    return { 
      success: false, 
      error: `Failed to send email: ${error}` 
    };
  }
}
