import * as React from "react";
import Link from "next/link";

import type { Inline, InlineSpan, RichBlock } from "@content/types";
import { interpolate, type TokenValues } from "@/lib/interpolate";

/**
 * Renders the content layer's rich-text model.
 *
 * Deliberately small: it supports exactly the marks the design already
 * uses and nothing more. Presentation lives here — the `strong` mark, for
 * example, renders with the same weight and colour the prose styles gave
 * it — so content files never carry class names.
 */

function isSpan(node: Inline): node is InlineSpan {
  return typeof node !== "string";
}

function applyMarks(
  node: InlineSpan,
  text: string,
  key: React.Key,
): React.ReactNode {
  let content: React.ReactNode = text;

  for (const mark of node.marks ?? []) {
    if (mark === "strong") {
      content = <strong className="font-semibold text-ink">{content}</strong>;
    } else if (mark === "code") {
      content = <code>{content}</code>;
    } else if (mark === "kbd") {
      content = <kbd>{content}</kbd>;
    }
  }

  if (node.href) {
    // External links open in place but drop the referrer chain; internal
    // ones go through the router.
    content = node.external ? (
      <a href={node.href} rel="noopener">
        {content}
      </a>
    ) : (
      <Link href={node.href}>{content}</Link>
    );
  }

  return <React.Fragment key={key}>{content}</React.Fragment>;
}

export function InlineContent({
  content,
  values,
}: {
  content: Inline[];
  values?: TokenValues;
}) {
  return (
    <>
      {content.map((node, index) =>
        isSpan(node) ? (
          applyMarks(node, interpolate(node.text, values), index)
        ) : (
          <React.Fragment key={index}>
            {interpolate(node, values)}
          </React.Fragment>
        ),
      )}
    </>
  );
}

export function RichText({
  blocks,
  values,
}: {
  blocks: RichBlock[];
  values?: TokenValues;
}) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const Heading = block.level === 2 ? "h2" : "h3";
          return <Heading key={index}>{interpolate(block.text, values)}</Heading>;
        }

        if (block.type === "list") {
          return (
            <ul key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <InlineContent content={item} values={values} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index}>
            <InlineContent content={block.content} values={values} />
          </p>
        );
      })}
    </>
  );
}
