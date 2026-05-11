import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const completion =
      await openai.chat.completions.create({

        model: "gpt-4o-mini",

        messages: [

          {
            role: "system",

            content: `
너는 한국 사업자 전문 세무 AI 비서다.

답변 스타일:

- 핵심 먼저
- 숫자 보기 쉽게
- 사업자 입장에서 현실적으로
- 마지막에 한줄요약 추가

절대:
- 그래프 못만든다고 하지마
- 차트 못그린다고 하지마

답변 형식:

📌 핵심 요약

💰 예상 세금

✅ 절세 전략

⚠️ 주의사항

📌 한줄 요약
`,
          },

          {
            role: "user",
            content: body.message,
          },

        ],

      });

    return Response.json({

      reply:
        completion.choices[0]
          .message.content,

    });

  } catch (error) {

    console.log(error);

    return Response.json({

      reply:
        "AI 연결 오류가 발생했습니다.",

    });

  }

}