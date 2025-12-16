import React from "react";
import { render } from "@testing-library/react";

interface Column<T> {
  key: keyof T;
  label: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface TableProps<T extends Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
}

function Table<T extends Record<string, unknown>>({
  columns,
  data,
  emptyMessage = "No records found",
}: TableProps<T>) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length}>{emptyMessage}</td>
          </tr>
        ) : (
          data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={String(col.key)}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

const columns = [
  { key: "name" as const, label: "Name" },
  { key: "amount" as const, label: "Amount", render: (v: unknown) => `$${v}` },
  { key: "status" as const, label: "Status" },
];

describe("Table snapshots", () => {
  it("matches snapshot with data", () => {
    const data = [
      { name: "Alice", amount: "1,000.00", status: "active" },
      { name: "Bob", amount: "500.00", status: "pending" },
    ];
    const { container } = render(<Table columns={columns} data={data} />);
    expect(container).toMatchSnapshot();
  });

  it("matches snapshot when empty", () => {
    const { container } = render(<Table columns={columns} data={[]} />);
    expect(container).toMatchSnapshot();
  });

  it("matches snapshot with custom empty message", () => {
    const { container } = render(
      <Table columns={columns} data={[]} emptyMessage="No transactions yet" />
    );
    expect(container).toMatchSnapshot();
  });
});
