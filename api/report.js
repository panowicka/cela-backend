export default async function handler(req, res) {
  // Setup security headers for backend execution compatibility
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { answers, archetype, expression } = req.body;

  if (!answers || !archetype) {
    return res.status(400).json({ error: 'Missing required data parameters' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'Anthropic API key is not configured on your server environment variables' });
  }

  const prompt = `You are CELA — a biological identity intelligence system. 
You have received the complete answers from a woman who has taken the CELA scan.

Her archetype is: ${archetype}
Her expression is: ${expression}

Here are all her answers:
${JSON.stringify(answers, null, 2)}

Write her complete biological identity report. Use her actual name throughout. Reference her specific typed answers — her grandmother's food, what her gut feels like, what her body keeps telling her, where she wants to be in one year.

The report must feel like it was written by someone who has known her for years and finally has the words to describe her precisely.

Structure your generation into clear paragraphs covering:
1. IDENTITY — who she is, her gift, her portrait
2. ROOTS — her ancestry, her grandmother's food, why she is this way biologically  
3. HER BODY RIGHT NOW — her specific patterns, her gut in her own words
4. HER SENSES — her personal scent anchor, her sensory environment, her music response
5. TRAJECTORY — where she is heading without the protocol, and who she becomes with it. Reference her one year vision specifically.
6. BECOMING — her complete protocol. Food medicine referencing her ancestry. Scent, sound, taste protocols. Movement. Environmental design.
7. HER BIOLOGICAL LETTER — write directly to her. Her name throughout. Reference everything she shared. Make her feel completely seen. This is the section she will screenshot and send to her best friend.

Tone: Intelligent, warm, precise. Never generic. Never vague. Never wellness clichés. The most brilliant woman she has ever met who also understands her biology better than her doctor.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 4000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('Anthropic API Error:', data);
      return res.status(500).json({ error: 'API error from system engine', details: data });
    }

    const report = data.content[0].text;
    return res.status(200).json({ report });

  } catch (error) {
    console.error('Serverless Catch Error:', error);
    return res.status(500).json({ error: 'Failed to generate report', details: error.message });
  }
}