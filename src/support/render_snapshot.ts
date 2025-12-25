/**
 * Convenience wrappers for snapshot rendering.
 */
import { render } from "@testing-library/react";
import { ReactElement } from "react";
import { prettyDOM } from "@testing-library/dom";

export function renderToString(element: ReactElement): string {
  const { container } = render(element);
  return prettyDOM(container.firstChild as Element, undefined, {
    highlight: false,
    maxLength: Infinity,
  }) ?? "";
}

export function renderForTest(element: ReactElement) {
  const result = render(element);
  const snapshot = prettyDOM(result.container, undefined, { highlight: false }) ?? "";
  return { ...result, snapshot };
}
