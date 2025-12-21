type Props = { children: React.ReactNode; color?: "green" | "gray" | "red" | "blue" };

export default function Badge({ children, color = "gray" }: Props) {
  const colors: Record<string, string> = {
    green: "bg-green-100 text-green-700",
    gray: "bg-gray-100 text-gray-700",
    red: "bg-red-100 text-red-700",
    blue: "bg-blue-100 text-blue-700",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color]}`}>{children}</span>
  );
}
