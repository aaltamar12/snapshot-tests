interface Props { status: "active" | "inactive" | "pending"; size?: "sm" | "md" }
const COLORS = { active: "bg-green-100 text-green-800", inactive: "bg-gray-100 text-gray-600", pending: "bg-yellow-100 text-yellow-800" };
export function StatusBadge({ status, size = "md" }: Props) {
  return <span className={`inline-flex items-center rounded-full font-medium ${COLORS[status]} ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"}`}>{status}</span>;
}
