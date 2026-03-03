import { useState, type ComponentProps } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FiCopy, FiCheck } from "react-icons/fi";

interface MarkdownRendererProps {
  content: string;
}

function CodeBlock({
  language,
  code,
}: {
  language: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg overflow-hidden my-3 border border-grey-border">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-grey-black text-white text-xs">
        <span className="font-medium">{language || "code"}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs hover:text-primary-light transition-colors duration-200 cursor-pointer"
        >
          {copied ? (
            <>
              <FiCheck className="w-3.5 h-3.5" />
              Copied!
            </>
          ) : (
            <>
              <FiCopy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      {/* Code */}
      <SyntaxHighlighter
        style={oneLight}
        language={language || "text"}
        PreTag="div"
        customStyle={{
          margin: 0,
          borderRadius: 0,
          fontSize: "13px",
          lineHeight: "1.6",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

type CodeComponentProps = ComponentProps<"code"> & { inline?: boolean };

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ inline, className, children, ...props }: CodeComponentProps) {
            const match = /language-(\w+)/.exec(className || "");
            const code = String(children).replace(/\n$/, "");

            if (!inline && match) {
              return <CodeBlock language={match[1]} code={code} />;
            }

            return (
              <code
                className="inline-code"
                {...props}
              >
                {children}
              </code>
            );
          },
          pre({ children }) {
            // If the child is already a CodeBlock (from the code renderer), render as-is
            return <>{children}</>;
          },
          table({ children }) {
            return (
              <div className="overflow-x-auto my-3">
                <table className="markdown-table">{children}</table>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
