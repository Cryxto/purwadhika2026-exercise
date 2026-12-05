import type { Detail } from "../data/profile";
import { LineText } from "./LineText";

export function DetailRow({ detail }: { readonly detail: Detail }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] gap-4 min-[720px]:grid-cols-[--spacing(150)_1fr] min-[720px]:gap-24">
      <dt className="pt-[0.15em] font-sc text-[0.9rem] font-semibold tracking-[0.08em] text-ink-soft min-[720px]:text-[--spacing(23)]">
        {detail.label}
      </dt>
      <dd className="text-[1.05rem] font-medium wrap-anywhere min-[720px]:text-[--spacing(26)]">
        {detail.lines.map((line) => (
          <span className="block" key={line.text}>
            <LineText line={line} />
          </span>
        ))}
      </dd>
    </div>
  );
}
