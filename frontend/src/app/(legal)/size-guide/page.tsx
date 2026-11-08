import type { Metadata } from "next"
import { Ruler } from "lucide-react"
import { sizeCharts } from "@/data/legal/size-guide"
import { CONTACT } from "@/lib/config"
import { PageHeader } from "../_components/page-header"

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Body measurements for Siyara kurtis, lehengas and saree blouses.",
}

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader
        title="Size Guide"
        description="All measurements are body measurements in inches. Between two sizes? Choose the larger one."
      />
      <p className="mt-6 flex items-start gap-3 rounded-2xl bg-blush-50 p-4 text-body-md text-text-secondary">
        <Ruler className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
        Measure over light clothing with a soft tape, keeping it snug but not tight. Need help? Call or WhatsApp{" "}
        {CONTACT.phone}.
      </p>
      {sizeCharts.map((chart) => (
        <section key={chart.title} className="mt-8">
          <h2 className="text-h4 font-semibold text-text-primary sm:text-h4">{chart.title}</h2>
          <p className="mt-1 text-body-md text-text-secondary">{chart.note}</p>
          {/* Four short columns fit a 375px phone, so the table never scrolls sideways. (A scroll
              box would need tabIndex={0} and a label, or keyboard users couldn't scroll it.) */}
          <div className="mt-3 overflow-hidden rounded-2xl border border-border-subtle">
            <table className="w-full text-left text-body-md">
              <caption className="sr-only">{chart.title} sizes, in inches</caption>
              <thead className="bg-blush-50 text-text-primary">
                <tr>
                  {chart.columns.map((col) => (
                    <th key={col} scope="col" className="px-3 py-3 font-semibold sm:px-4">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {chart.rows.map(([size, ...values]) => (
                  <tr key={size}>
                    <th scope="row" className="px-3 py-2.5 font-semibold text-text-primary sm:px-4">
                      {size}
                    </th>
                    {values.map((v, i) => (
                      <td key={i} className="px-3 py-2.5 text-text-secondary tabular-nums sm:px-4">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  )
}
