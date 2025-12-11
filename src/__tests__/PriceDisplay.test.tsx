import React from "react";
import { render } from "@testing-library/react";
import { PriceDisplay } from "../components/PriceDisplay";

describe("PriceDisplay", () => {
  it("renders price correctly", () => {
    const { getByText } = render(<PriceDisplay amountCents={4999} />);
    expect(getByText("$49.99")).toBeTruthy();
  });

  it("matches snapshot with original price", () => {
    const { container } = render(
      <PriceDisplay amountCents={4999} originalCents={6999} showOriginal />
    );
    expect(container).toMatchSnapshot();
  });

  it("matches snapshot for different locale", () => {
    const { container } = render(<PriceDisplay amountCents={9900} currency="EUR" locale="de-DE" />);
    expect(container).toMatchSnapshot();
  });
});
