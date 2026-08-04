import type { SpecGroup } from "@/data/products";

interface SpecificationTableProps {
  group: SpecGroup;
}

/**
 * Technical specification table.
 *
 * Two presentations of the same data, so it stays usable at every width:
 *  - below `sm`: a stacked definition list — label above value, no clipping and
 *    no horizontal scrolling on a 320px screen.
 *  - `sm` and up: a two-column table with a proper `<th scope="row">` for each
 *    label, wrapped in an `overflow-x: auto` container as a safety net for
 *    unusually long values.
 */
export function SpecificationTable({ group }: SpecificationTableProps) {
  return (
    <div>
      {group.title ? (
        <h3 className="font-heading text-lg text-navy-900 sm:text-xl">{group.title}</h3>
      ) : null}

      {/* Stacked cards — small screens */}
      <dl className="mt-4 divide-y divide-steel-200 overflow-hidden rounded-lg border border-steel-200 sm:hidden">
        {group.rows.map((row) => (
          <div key={row.label} className="bg-white px-4 py-3.5 odd:bg-steel-25">
            <dt className="text-[0.75rem] font-semibold tracking-[0.08em] text-steel-500 uppercase">
              {row.label}
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-navy-900">{row.value}</dd>
          </div>
        ))}
      </dl>

      {/* Table — sm and up */}
      <div className="scroll-x mt-4 hidden rounded-lg border border-steel-200 sm:block">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <caption className="sr-only">
            {group.title ?? "Technical specifications"}
          </caption>
          <tbody className="divide-y divide-steel-200">
            {group.rows.map((row) => (
              <tr key={row.label} className="bg-white even:bg-steel-25">
                <th
                  scope="row"
                  className="w-2/5 px-5 py-3.5 align-top font-semibold text-navy-900"
                >
                  {row.label}
                </th>
                <td className="px-5 py-3.5 align-top leading-relaxed text-steel-700">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {group.note ? (
        <p className="mt-3 text-xs leading-relaxed text-steel-500">{group.note}</p>
      ) : null}
    </div>
  );
}
