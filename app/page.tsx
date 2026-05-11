"use client";

import { useEffect, useRef, useState } from "react";

import GraphCard from "./components/GraphCard";
import TaxReport from "./components/TaxReport";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type CheckItem = {
  text: string;
  checked: boolean;
};

export default function Home() {

  // =========================
  // 상태
  // =========================

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [chat, setChat] =
    useState<ChatMessage[]>([]);

  const [openMenu, setOpenMenu] =
    useState<string | null>(null);

  const [sales, setSales] =
    useState("");

  const [income, setIncome] =
    useState("");

  const [monthlySales,
    setMonthlySales] =
    useState("");

  const [industry,
    setIndustry] =
    useState("");

  const chatEndRef =
    useRef<HTMLDivElement | null>(null);

  // =========================
  // 절세 체크리스트
  // =========================

  const [checkList, setCheckList] =
    useState<CheckItem[]>([
      {
        text: "차량 비용처리",
        checked: false,
      },
      {
        text: "광고비 비용처리",
        checked: false,
      },
      {
        text: "직원 식대 처리",
        checked: false,
      },
      {
        text: "홈오피스 처리",
        checked: false,
      },
      {
        text: "세금계산서 확인",
        checked: false,
      },
    ]);

  // =========================
  // 자동 스크롤
  // =========================

  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [chat, loading]);

  // =========================
  // 채팅 저장
  // =========================

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "tax-ai-chat"
      );

    if (saved) {
      setChat(JSON.parse(saved));
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "tax-ai-chat",
      JSON.stringify(chat)
    );

  }, [chat]);

  // =========================
  // GPT 전송
  // =========================

  async function sendMessage(
    customMessage?: string
  ) {

    const finalMessage =
      customMessage || message;

    if (!finalMessage.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: finalMessage,
    };

    setChat((prev) => [
      ...prev,
      userMessage,
    ]);

    setMessage("");
    setLoading(true);

    try {

      const res = await fetch(
        "/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            message: finalMessage,
          }),
        }
      );

      const data = await res.json();

      const aiMessage: ChatMessage = {
        role: "assistant",
        content:
          data.reply ||
          "응답이 없습니다.",
      };

      setChat((prev) => [
        ...prev,
        aiMessage,
      ]);

    } catch {

      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "AI 연결 오류가 발생했습니다.",
        },
      ]);

    }

    setLoading(false);
  }

  // =========================
  // 새 대화
  // =========================

  function resetChat() {

    setChat([]);

    localStorage.removeItem(
      "tax-ai-chat"
    );
  }

  // =========================
  // AI 분석
  // =========================

  async function analyzeVAT() {

    if (!sales.trim()) return;

    await sendMessage(
      `매출 ${sales} 기준 예상 부가세와 절세 전략 자세히 설명해줘`
    );
  }

  async function analyzeIncomeTax() {

    if (!income.trim()) return;

    await sendMessage(
      `연 소득 ${income} 기준 종합소득세 예상과 절세 전략 자세히 설명해줘`
    );
  }

  async function analyzeMonthlySales() {

    if (!monthlySales.trim()) return;

    await sendMessage(
      `월 매출 ${monthlySales} 사업자의 세무 리스크와 절세 전략 설명해줘`
    );
  }

  async function analyzeIndustry() {

    if (!industry.trim()) return;

    await sendMessage(
      `${industry} 업종 사업자의 절세 전략과 세금 주의사항 설명해줘`
    );
  }

  async function analyzeChecklist(
    item: string
  ) {

    await sendMessage(
      `${item} 절세 항목이 왜 중요한지 사업자 기준으로 설명해줘`
    );
  }

  // =========================
  // 진행률
  // =========================

  const completedCount =
    checkList.filter(
      (item) => item.checked
    ).length;

  const progress =
    Math.round(
      (
        completedCount /
        checkList.length
      ) * 100
    );

  return (

    <main className="bg-black text-white min-h-screen flex">

      {/* ========================= */}
      {/* 사이드바 */}
      {/* ========================= */}

      <aside className="w-[250px] border-r border-zinc-800 p-4 flex flex-col gap-4 overflow-y-auto">

        {/* 로고 */}
        <h1
          onClick={resetChat}
          className="text-3xl font-bold leading-tight cursor-pointer hover:opacity-70 transition"
        >
          사장님
          <br />
          세무 AI
        </h1>

        {/* 새 대화 */}
        <button
          onClick={resetChat}
          className="bg-zinc-900 hover:bg-zinc-800 transition p-4 rounded-2xl text-left"
        >
          💬 AI 채팅
        </button>

        {/* 계산기 */}
        <div className="bg-zinc-900 rounded-2xl overflow-hidden">

          <button
            onClick={() =>
              setOpenMenu(
                openMenu === "calc"
                  ? null
                  : "calc"
              )
            }
            className="w-full p-4 flex justify-between hover:bg-zinc-800 transition"
          >
            <span>📊 계산기</span>

            <span>
              {openMenu === "calc"
                ? "−"
                : "+"}
            </span>
          </button>

          {openMenu === "calc" && (

            <div className="p-4 border-t border-zinc-800 flex flex-col gap-5">

              <div>

                <input
                  value={sales}
                  onChange={(e) =>
                    setSales(
                      e.target.value
                    )
                  }
                  placeholder="예: 2억"
                  className="w-full p-3 rounded-xl bg-zinc-800 outline-none mb-2"
                />

                <button
                  onClick={analyzeVAT}
                  className="w-full bg-white text-black p-3 rounded-xl font-bold"
                >
                  부가세 분석
                </button>

              </div>

              <div>

                <input
                  value={income}
                  onChange={(e) =>
                    setIncome(
                      e.target.value
                    )
                  }
                  placeholder="예: 5천만"
                  className="w-full p-3 rounded-xl bg-zinc-800 outline-none mb-2"
                />

                <button
                  onClick={
                    analyzeIncomeTax
                  }
                  className="w-full bg-white text-black p-3 rounded-xl font-bold"
                >
                  종소세 분석
                </button>

              </div>

            </div>

          )}

        </div>

        {/* 사업 도우미 */}
        <div className="bg-zinc-900 rounded-2xl overflow-hidden">

          <button
            onClick={() =>
              setOpenMenu(
                openMenu === "biz"
                  ? null
                  : "biz"
              )
            }
            className="w-full p-4 flex justify-between hover:bg-zinc-800 transition"
          >
            <span>🏢 사업 도우미</span>

            <span>
              {openMenu === "biz"
                ? "−"
                : "+"
              }
            </span>
          </button>

          {openMenu === "biz" && (

            <div className="p-4 border-t border-zinc-800 flex flex-col gap-5">

              <div>

                <input
                  value={monthlySales}
                  onChange={(e) =>
                    setMonthlySales(
                      e.target.value
                    )
                  }
                  placeholder="예: 30억"
                  className="w-full p-3 rounded-xl bg-zinc-800 outline-none mb-2"
                />

                <button
                  onClick={
                    analyzeMonthlySales
                  }
                  className="w-full bg-white text-black p-3 rounded-xl font-bold"
                >
                  월 매출 분석
                </button>

              </div>

              <div>

                <input
                  value={industry}
                  onChange={(e) =>
                    setIndustry(
                      e.target.value
                    )
                  }
                  placeholder="예: 부동산"
                  className="w-full p-3 rounded-xl bg-zinc-800 outline-none mb-2"
                />

                <button
                  onClick={
                    analyzeIndustry
                  }
                  className="w-full bg-white text-black p-3 rounded-xl font-bold"
                >
                  업종 분석
                </button>

              </div>

            </div>

          )}

        </div>

        {/* 절세도구 */}
        <div className="bg-zinc-900 rounded-2xl overflow-hidden">

          <button
            onClick={() =>
              setOpenMenu(
                openMenu === "save"
                  ? null
                  : "save"
              )
            }
            className="w-full p-4 flex justify-between hover:bg-zinc-800 transition"
          >
            <span>✅ 절세 도구</span>

            <span>
              {openMenu === "save"
                ? "−"
                : "+"
              }
            </span>
          </button>

          {openMenu === "save" && (

            <div className="p-4 border-t border-zinc-800">

              <div className="flex flex-col gap-3">

                {checkList.map(
                  (item, index) => (

                    <label
                      key={index}
                      className="flex items-center gap-3 cursor-pointer"
                    >

                      <input
                        type="checkbox"
                        checked={
                          item.checked
                        }
                        onChange={() => {

                          const updated = [
                            ...checkList,
                          ];

                          updated[
                            index
                          ].checked =
                            !updated[index]
                              .checked;

                          setCheckList(
                            updated
                          );

                          analyzeChecklist(
                            item.text
                          );

                        }}
                      />

                      <span>
                        {item.text}
                      </span>

                    </label>

                  )
                )}

              </div>

              <div className="mt-5">

                <div className="w-full bg-zinc-800 rounded-full h-4 overflow-hidden">

                  <div
                    style={{
                      width: `${progress}%`,
                    }}
                    className="bg-green-500 h-full transition-all"
                  />

                </div>

                <p className="mt-2 text-green-400 text-sm">
                  절세 진행률 {progress}%
                </p>

              </div>

            </div>

          )}

        </div>

        {/* 세금 캘린더 */}
        <div className="bg-zinc-900 rounded-2xl p-4">

          <p className="font-bold mb-3">
            📅 세금 캘린더
          </p>

          <div className="flex flex-col gap-2 text-sm">

            <div className="bg-zinc-800 p-3 rounded-xl">
              1월 - 부가세 예정신고
            </div>

            <div className="bg-zinc-800 p-3 rounded-xl">
              5월 - 종합소득세 신고
            </div>

            <div className="bg-zinc-800 p-3 rounded-xl">
              7월 - 부가세 확정신고
            </div>

            <div className="bg-zinc-800 p-3 rounded-xl">
              11월 - 부가세 예정신고
            </div>

          </div>

        </div>

      </aside>

      {/* 메인 */}
      <section className="flex-1 flex flex-col h-screen">

        {chat.length === 0 ? (

          <div className="flex-1 flex flex-col items-center justify-center px-6">

            <h2 className="text-6xl font-bold mb-5">
              👋 대화를 시작해보세요
            </h2>

            <p className="text-gray-400 mb-10 text-xl">
              세무 질문을 AI에게 물어보세요.
            </p>

            <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">

              {[
                "부가세가 뭐야?",
                "절세 팁 알려줘",
                "개인사업자 vs 법인",
                "직원 3.3% 설명",
              ].map((q, i) => (

                <button
                  key={i}
                  onClick={() =>
                    sendMessage(q)
                  }
                  className="bg-zinc-900 hover:bg-zinc-800 transition p-5 rounded-2xl text-left"
                >
                  {q}
                </button>

              ))}

            </div>

          </div>

        ) : (

          <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-5">

            {chat.map((msg, index) => (

              <div
                key={index}
                className={`max-w-[75%] p-5 rounded-3xl whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-white text-black self-end"
                    : "bg-zinc-800 self-start"
                }`}
              >
                {msg.content}
              </div>

            ))}

            {loading && (

              <div className="bg-zinc-800 self-start p-5 rounded-3xl animate-pulse">
                AI가 답변 작성중...
              </div>

            )}

            
            

            

            <div ref={chatEndRef} />

          </div>

        )}

        {/* 입력창 */}
        <div className="p-5 border-t border-zinc-800 flex gap-3">

          <input
            value={message}
            onChange={(e) =>
              setMessage(
                e.target.value
              )
            }
            onKeyDown={(e) => {

              if (e.key === "Enter") {
                sendMessage();
              }

            }}
            placeholder="세무 질문을 입력하세요..."
            className="flex-1 bg-zinc-900 p-5 rounded-2xl outline-none"
          />

          <button
            onClick={() =>
              sendMessage()
            }
            className="bg-white text-black px-8 rounded-2xl font-bold"
          >
            전송
          </button>

        </div>

      </section>

    </main>
  );
}