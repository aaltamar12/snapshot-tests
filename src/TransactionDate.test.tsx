/**
 * Demonstrates correct approach for snapshot-testing date components.
 *
 * PROBLEM: Using new Date() in snapshot tests produces different output each run.
 * SOLUTION: Always pass a fixed date as a prop.
 */
import React from "react";
import { render } from "@testing-library/react";

interface TransactionDateProps {
  date: Date;
  locale?: string;
}

function TransactionDate({ date, locale = "en-US" }: TransactionDateProps) {
  return (
    <time dateTime={date.toISOString()}>
      {date.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" })}
    </time>
  );
}

const FIXED_DATE = new Date("2025-01-15T10:00:00.000Z");

describe("TransactionDate snapshots", () => {
  it("renders en-US date format", () => {
    const { container } = render(<TransactionDate date={FIXED_DATE} locale="en-US" />);
    expect(container).toMatchSnapshot();
  });

  it("renders es locale date format", () => {
    const { container } = render(<TransactionDate date={FIXED_DATE} locale="es" />);
    expect(container).toMatchSnapshot();
  });

  it("renders correct ISO dateTime attribute", () => {
    const { container } = render(<TransactionDate date={FIXED_DATE} />);
    expect(container.querySelector("time")?.getAttribute("dateTime")).toBe(FIXED_DATE.toISOString());
  });
});
