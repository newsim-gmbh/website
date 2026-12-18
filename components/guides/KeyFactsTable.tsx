import type { KeyFact } from "@/lib/guides";

export function KeyFactsTable({ facts }: { facts: KeyFact[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-sm">
        <tbody>
          {facts.map((fact, i) => (
            <tr key={fact.label} className={i % 2 === 1 ? "bg-surface" : "bg-background"}>
              <th scope="row" className="w-[40%] px-5 py-3.5 text-left font-medium text-ink-soft sm:w-[32%]">
                {fact.label}
              </th>
              <td className="px-5 py-3.5 text-ink">{fact.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
