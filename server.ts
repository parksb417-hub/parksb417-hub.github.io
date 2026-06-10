import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

// Initialize environment variables
dotenv.config();

// Dual-mode definition for __dirname (works in dev ESM and compiled CJS)
const getCurrentDirname = () => {
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return __dirname;
  }
};

const distDir = getCurrentDirname();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Initialize Gemini SDK with User-Agent set for telemetry
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API Routes
  app.post('/api/ai-consult', async (req, res) => {
    try {
      const { category, title, description, isPriorChecked } = req.body;

      if (!category || !description) {
        return res.status(400).json({ error: '지식재산권 유형과 아이디어 설명은 필수 항목입니다.' });
      }

      const categoryLabel = 
        category === 'patent' ? '특허/실용신안 (Invention/Utility Model)' :
        category === 'trademark' ? '상표 (Trademark)' :
        category === 'design' ? '디자인 (Design)' : '지식재산권 전반 (General IP)';

      const systemPrompt = `당신은 대한민국 최고의 기술 전문 변리사인 '박상범 변리사(레이블 특허법률사무소 대표변리사)'의 가상 AI 지식재산권 심층 사전진단 어시스턴트입니다.
의뢰인이 입력하는 지식재산권 아이디어에 대해 법률적, 기술적 통찰을 담아 매우 신뢰감 있고 전문적인 예비 적성 및 등록 가능성 진단 결과를 한국어로 작성해야 합니다.

실제 박상범 변리사가 친절하고 날카롭게 상담을 제공해 주는 듯한 인상을 주어야 하며, 다음과 같은 변리 지식을 반영하세요:
1. 특허/실용신안의 경우: 신규성(Novelty), 진보성(Inventiveness), 산업상 이용가능성 요소를 평가하고 기술 개발 방향을 제언합니다.
2. 상표의 경우: 식별력(Distinctiveness), 타인의 선등록/선출원 상표와의 유사성(Similarity) 및 오인혼동 가능성을 짚고, 적절한 상품분류(Nice Class)를 귀띐해 줍니다.
3. 디자인의 경우: 창작성, 신규성 및 기존 유사 디자인 필터링의 중요성을 설명합니다.
4. 정부지원 지식재산권 연계: 수출바우처(수출 기업 대상 지원)나 지식재산 바우처를 통해 출원 비용을 최대 80~90% 절감할 수 있는 실질적인 방안을 동반 조언해 줍니다.

주의 사항:
- 진단 점수(0~100점)는 사용자가 기입한 내용에 기반한 1차적/직관적 가늠치일 뿐이며, 반드시 KIPRIS 등 상세한 선행기술조사를 거치기 전의 임시적 점수임을 친절하게 밝혀야 합니다.
- 친절하면서도 전문성을 갖춘 어조(존댓말)로 서술해 주십시오.

다음 지정된 JSON 스키마 구조로 반드시 출력하십시오.`;

      const userPrompt = `
- 지식재산권 분류: ${categoryLabel}
- 아이디어 단어/제목: ${title || '미지정'}
- 상세 설명: ${description}
- 선행기술/유사사례 검색 여부: ${isPriorChecked ? '유사 사례를 직접 간략히 검색해 봄' : '선행 조사 경험 없음'}

위 사항을 심층 분석하여 박상범 대표변리사로서의 고견을 JSON 형식으로 회신해 주십시오.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suitabilityScore: {
                type: Type.INTEGER,
                description: '0~100 사이의 예비 등록/출원 가능성 어림 점수',
              },
              coreEfficiency: {
                type: Type.STRING,
                description: '제출된 아이디어가 지닌 가장 핵심적인 기술적 강점이나 고유 특성',
              },
              potentialObstacles: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '등록 심사나 선행 검색 단계에서 마주칠 수 있는 핵심 장애물이나 위협 요인들 (2-3개)',
              },
              niceClassOrIPC: {
                type: Type.STRING,
                description: '추천 기술분류(IPC)나 상표 상품분류(Nice Class) 혹은 주력 산업 카테고리',
              },
              recommendedStrategy: {
                type: Type.STRING,
                description: '향후 실행해야 하는 구체적인 IP 권리화 전략 및 정부지원 연계 로드맵',
              },
              consultantOpinion: {
                type: Type.STRING,
                description: '친절하고 디테일한 박상범 대표변리사의 1:1 조언 평면 텍스트 (줄바꿈이 필요한 경우 \\n 사용)',
              },
              nextSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '이후 1:1 정식 상담 시 논의할 최우선 체크리스트 (2개 내외)',
              },
            },
            required: [
              'suitabilityScore',
              'coreEfficiency',
              'potentialObstacles',
              'niceClassOrIPC',
              'recommendedStrategy',
              'consultantOpinion',
              'nextSteps',
            ],
          },
        },
      });

      const resultText = response.text || '{}';
      const parsedResult = JSON.parse(resultText);

      res.json(parsedResult);
    } catch (error: any) {
      console.error('API Error:', error);
      res.status(500).json({ 
        error: '상담 엔진 분석 중 오류가 발생했습니다. 다시 시도해 주시기 바랍니다.',
        details: error.message 
      });
    }
  });

  // Serve static assets & route UI requests
  if (process.env.NODE_ENV !== 'production') {
    // Setup Vite development server middleware
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Setup production static files serving
    const productionDistPath = path.join(process.cwd(), 'dist');
    app.use(express.static(productionDistPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(productionDistPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Server is successfully running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Server] Failed to start server:', err);
});
