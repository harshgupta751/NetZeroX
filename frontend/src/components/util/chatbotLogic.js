export const getBotResponse = (message) => {
  const lower = message.toLowerCase();

  const rules = [
    {
      keywords: ['hello', 'hi', 'hey'],
      reply: "Hello 👋! I’m your Carbon Offset Assistant. Ask me about carbon credits, prices, or our projects.",
    },
    {
      keywords: ['carbon', 'offset', 'emission', 'neutral'],
      reply: "Carbon offsetting means balancing out your carbon footprint by supporting green projects that reduce CO₂. We help you find verified ones 🌱.",
    },
    {
      keywords: ['project', 'initiative', 'tree', 'solar', 'energy'],
      reply: "We currently list projects like reforestation in Assam 🌳, solar power setups in Gujarat ☀️, and waste-to-energy projects in Delhi 🔄.",
    },
    {
      keywords: ['price', 'cost', 'credit', 'buy'],
      reply: "Each carbon credit equals 1 ton of CO₂ reduced. Prices range between ₹800 - ₹4000 depending on project type and certification.",
    },
    {
      keywords: ['calculator', 'calculate', 'estimate'],
      reply: "Use our carbon calculator to estimate your yearly emissions — based on travel, electricity, and fuel use 🚗⚡. Try it under the Calculator tab!",
    },
    {
      keywords: ['help', 'support', 'contact'],
      reply: "Our support team is available at support@carbonmarketplace.in 💌 — or check the FAQ section for instant answers.",
    },
  ];

  // Match message with rules
  for (const rule of rules) {
    if (rule.keywords.some(word => lower.includes(word))) {
      return rule.reply;
    }
  }

  // Default fallback
  return "I'm not sure I understood 🤔 — try asking about 'carbon projects', 'credits', or 'calculator'.";
};
