type Props = {
  tax: number;
  saved: number;
};

export default function TaxReport({ tax, saved }: Props) {
  const finalTax = tax - saved;

  const recommended = [
    "차량 비용 처리",
    "광고비 비용 처리",
    "직원 식대 처리",
    "전자세금계산서 활용",
  ];

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl mt-6">
      <h2 className="font-bold mb-4">📄 AI 세무 리포트</h2>

      <div className="space-y-2 text-sm">
        <p>기준 세금: {tax.toLocaleString()}원</p>

        <p className="text-green-400">
          절세 효과: -{saved.toLocaleString()}원
        </p>

        <p className="text-blue-400">
          최종 세금: {finalTax.toLocaleString()}원
        </p>
      </div>

      <div className="mt-5">
        <p className="font-bold mb-2">📌 추천 전략</p>

        <ul className="list-disc pl-5 text-gray-300">
          {recommended.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}