import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface NutritionalInfo {
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  servingSize: string;
  confidence: number;
}

export async function analyzeFoodImage(imageBase64: string): Promise<NutritionalInfo> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analise esta imagem de comida e retorne as informações nutricionais em formato JSON. 
              Seja preciso e detalhado. Retorne APENAS o JSON sem texto adicional.
              Formato esperado:
              {
                "foodName": "nome do alimento",
                "calories": número de calorias,
                "protein": gramas de proteína,
                "carbs": gramas de carboidratos,
                "fat": gramas de gordura,
                "fiber": gramas de fibra,
                "servingSize": "tamanho da porção estimada",
                "confidence": número de 0 a 100 indicando confiança na análise
              }`
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`
              }
            }
          ]
        }
      ],
      max_tokens: 500,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('Nenhuma resposta da API');
    }

    // Parse JSON da resposta
    const nutritionalInfo = JSON.parse(content);
    return nutritionalInfo;
  } catch (error) {
    console.error('Erro ao analisar imagem:', error);
    throw new Error('Falha ao analisar a imagem. Tente novamente.');
  }
}
