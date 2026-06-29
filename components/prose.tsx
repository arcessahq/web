import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-grey-dark">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="font-display mt-12 text-3xl font-light tracking-tight text-heading">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 text-xl font-semibold text-heading">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-6 text-lg font-semibold text-heading">
              {children}
            </h4>
          ),
          p: ({ children }) => <p>{children}</p>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-brand underline underline-offset-2 hover:opacity-80"
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="list-disc space-y-2 pl-6">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-2 pl-6">{children}</ol>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-heading">{children}</strong>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-base">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-grey/20 px-4 py-3 font-semibold text-heading">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-grey/10 px-4 py-3 align-top">
              {children}
            </td>
          ),
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
