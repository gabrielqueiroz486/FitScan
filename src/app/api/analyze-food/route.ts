import { NextRequest, NextResponse } from 'next/server';
import { analyzeFoodImage } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json();

    if (!image) {
      return NextResponse.json(
        { error: 'Imagem não fornecida' },
        { status: 400 }
      );
    }

    // Remove o prefixo data:image/...;base64, se existir
    const base64Image = image.replace(/^data:image\/\w+;base64,/, '');

    const nutritionalInfo = await analyzeFoodImage(base64Image);

    return NextResponse.json(nutritionalInfo);
  } catch (error) {
    console.error('Erro na API:', error);
    return NextResponse.json(
      { error: 'Erro ao processar a imagem' },
      { status: 500 }
    );
  }
}
