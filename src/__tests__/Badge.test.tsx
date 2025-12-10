import React from "react";
import { render } from "@testing-library/react";
import { Badge } from "../components/Badge";

describe("Badge", () => {
  it("matches default snapshot", () => {
    const { container } = render(<Badge label="Active" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it("matches success variant snapshot", () => {
    const { container } = render(<Badge label="Paid" variant="success" dot />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it("matches danger variant snapshot", () => {
    const { container } = render(<Badge label="Failed" variant="danger" size="sm" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it("renders with correct text", () => {
    const { getByText } = render(<Badge label="Hello" />);
    expect(getByText("Hello")).toBeTruthy();
  });

  it("renders dot when requested", () => {
    const { container } = render(<Badge label="Online" variant="success" dot />);
    const spans = container.querySelectorAll("span");
    expect(spans.length).toBeGreaterThan(1);
  });
});
