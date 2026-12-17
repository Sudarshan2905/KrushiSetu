require('dotenv').config();

const axios = require('axios');

async function checkGroqModels() {
  console.log('\n🌾 KrushiMitra - Groq Model Checker');
  console.log('====================================\n');

  // Check API key
  if (!process.env.GROQ_API_KEY) {
    console.log('❌ GROQ_API_KEY is missing from .env');
    return;
  }

  console.log('✅ GROQ_API_KEY found in .env');
  console.log('🔑 Key starts with:', process.env.GROQ_API_KEY.substring(0, 7) + '...');
  console.log('\n🔍 Checking available Groq models...\n');

  try {
    const response = await axios.get(
      'https://api.groq.com/openai/v1/models',
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`
        }
      }
    );

    const models = response.data.data || [];

    if (models.length === 0) {
      console.log('⚠️ No models returned.');
      return;
    }

    console.log('✅ Groq API connection successful!\n');

    console.log('========== AVAILABLE MODELS ==========\n');

    models.forEach((model, index) => {
      console.log(`${index + 1}. ${model.id}`);
    });

    console.log('\n======================================');

    const chatModel = 'llama-3.3-70b-versatile';

    const found = models.some(
      model => model.id === chatModel
    );

    console.log('\n🔎 Checking your required model:');
    console.log(chatModel);

    if (found) {
      console.log('\n✅ YES — your API key can see this model.');
      console.log('\nUse this in .env:');
      console.log(`GROQ_CHAT_MODEL=${chatModel}`);
    } else {
      console.log('\n❌ This model is NOT available in the models returned for your API key.');

      console.log('\n👉 Look at the list above and choose an appropriate chat model.');

      const instantModel = models.find(
        model => model.id === 'llama-3.1-8b-instant'
      );

      if (instantModel) {
        console.log('\n✅ Recommended alternative found:');
        console.log('GROQ_CHAT_MODEL=llama-3.1-8b-instant');
      }
    }

  } catch (error) {

    console.log('\n❌ Groq API request failed.\n');

    if (error.response) {
      console.log('HTTP Status:', error.response.status);
      console.log('Groq response:');
      console.log(error.response.data);
    } else {
      console.log('Error:', error.message);
    }
  }
}

checkGroqModels();