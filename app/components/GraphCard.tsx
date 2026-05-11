type Props = {
  tax: number;
  saved: number;
};

export default function GraphCard({ tax, saved }: Props) {
  const finalTax = tax - saved;

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl mt-6">

      <h2 className="font-bold mb-4">📊 세금 요약</h2>

      {/* 숫자만 보여주는 구조 (그래프 제거) */}
      <div className="grid grid-cols-3 gap-4 text-sm">

        <div className="bg-zinc-800 p-4 rounded-xl">
          기준
          <div className="font-bold mt-1">
            {tax.toLocaleString()}원
          </div>
        </div>

        <div className="bg-zinc-800 p-4 rounded-xl">
          절세
          <div className="font-bold text-green-400 mt-1">
            -{saved.toLocaleString()}원
          </div>
        </div>

        <div className="bg-zinc-800 p-4 rounded-xl">
          최종
          <div className="font-bold text-blue-400 mt-1">
            {finalTax.toLocaleString()}원
          </div>
        </div>

      </div>

      {/* 그래프 완전 제거 → 대신 설명 */}
      <div className="mt-5 text-gray-400 text-sm">
        그래프 대신 핵심 수치 기반으로 세금 구조를 표시합니다.
      </div>

    </div>
  );
}