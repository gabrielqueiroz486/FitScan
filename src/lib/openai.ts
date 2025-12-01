export async function analyzeFoodImage(imageBase64: string): Promise<{
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  description: string;
}> {
  try {
    const response = await fetch('/api/analyze-food', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ imageBase64 }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Falha ao analisar imagem');
    }

    const result = await response.json();
    
    return {
      name: result.name || 'Comida Desconhecida',
      calories: result.calories || 0,
      protein: result.protein || 0,
      carbs: result.carbs || 0,
      fat: result.fat || 0,
      fiber: result.fiber || 0,
      description: result.description || 'Sem descrição disponível',
    };
  } catch (error) {
    console.error('Erro ao analisar imagem de comida:', error);
    throw error;
  }
}
