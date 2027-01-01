import { portfolioData } from "@/data/portfolio";
import { CopyButton } from "@/components/CopyButton";

const PROFILE_LINES: {
  key: string;
  padding: string;
  value: string;
  terminator: string;
}[] = [
  { key: "name", padding: "     ", value: "'Nagaram Manoj Kumar'", terminator: "," },
  { key: "role", padding: "     ", value: "'SAP ABAP Developer'", terminator: "," },
  { key: "cert", padding: "     ", value: "'SAP Joule Studio Dev'", terminator: "," },
  { key: "degree", padding: "   ", value: "'B.Tech CSE (AI) | 2022-2026'", terminator: "," },
  { key: "training", padding: " ", value: "'JKS Learning | SAP ABAP'", terminator: "," },
  { key: "sap_stack", padding: "", value: "'CDS · OO ALV · BDC · BAPI'", terminator: "," },
  { key: "py_stack", padding: " ", value: "'Python · FastAPI · RAG · ML'", terminator: "," },
  { key: "status", padding: "   ", value: "'Open to opportunities'", terminator: "." },
];

export function CodeCard() {
  const { codeCard } = portfolioData.hero;

  return (
    <div className="surface-card relative overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[#26262B] bg-[#141418] px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#8EF0C0]"
            aria-hidden="true"
          />
          <span className="truncate font-mono text-xs font-medium text-[#F2F2EE]">
            {codeCard.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden rounded-full border border-[#8EF0C0]/25 bg-[#8EF0C0]/8 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#8EF0C0] sm:inline-flex">
            {codeCard.badge}
          </span>
          <CopyButton value={codeCard.rawCode} label="ABAP profile class" />
        </div>
      </div>

      <div className="overflow-x-auto px-3.5 py-4 sm:px-4 sm:py-5">
        <pre className="font-mono text-[10.5px] leading-[1.78] sm:text-[11px] xl:text-[11.5px]">
          <code>
            <span className="flex gap-2.5">
              <span
                className="w-4 shrink-0 select-none text-right text-[#858991]"
                aria-hidden="true"
              >
                1
              </span>
              <span className="whitespace-pre">
                <span className="text-[#8EF0C0]">CLASS</span>{" "}
                <span className="font-semibold text-[#F2F2EE]">
                  zcl_manoj_kumar
                </span>{" "}
                <span className="text-[#8EF0C0]">DEFINITION FINAL</span>
                <span className="text-[#9A9DA3]">.</span>
              </span>
            </span>

            <span className="flex gap-2.5">
              <span
                className="w-4 shrink-0 select-none text-right text-[#858991]"
                aria-hidden="true"
              >
                2
              </span>
              <span className="whitespace-pre pl-2.5">
                <span className="text-[#8EF0C0]">PUBLIC SECTION</span>
                <span className="text-[#9A9DA3]">.</span>
              </span>
            </span>

            <span className="flex gap-2.5">
              <span
                className="w-4 shrink-0 select-none text-right text-[#858991]"
                aria-hidden="true"
              >
                3
              </span>
              <span className="whitespace-pre pl-5">
                <span className="text-[#8EF0C0]">CONSTANTS</span>
                <span className="text-[#9A9DA3]">:</span>
              </span>
            </span>

            {PROFILE_LINES.map((line, index) => (
              <span key={line.key} className="flex gap-2.5">
                <span
                  className="w-4 shrink-0 select-none text-right text-[#858991]"
                  aria-hidden="true"
                >
                  {index + 4}
                </span>
                <span className="whitespace-pre pl-5">
                  <span className="text-[#D0D3D8]">{line.key}</span>
                  <span>{line.padding}</span>{" "}
                  <span className="text-[#8EF0C0]">TYPE</span>{" "}
                  <span className="text-[#9A9DA3]">string</span>{" "}
                  <span className="text-[#8EF0C0]">VALUE</span>{" "}
                  <span className="text-[#F2F2EE]">{line.value}</span>
                  <span className="text-[#9A9DA3]">{line.terminator}</span>
                </span>
              </span>
            ))}

            <span className="flex gap-2.5">
              <span
                className="w-4 shrink-0 select-none text-right text-[#858991]"
                aria-hidden="true"
              >
                12
              </span>
              <span className="whitespace-pre">
                <span className="text-[#8EF0C0]">ENDCLASS</span>
                <span className="text-[#9A9DA3]">.</span>
              </span>
            </span>
          </code>
        </pre>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#26262B] bg-[#0C0C0E] px-4 py-2.5 font-mono text-[11px] text-[#9A9DA3] sm:px-5">
        <span>{codeCard.sourceMeta}</span>
        <span>{codeCard.fieldsMeta}</span>
      </div>
    </div>
  );
}
