import { StyleSheet } from "@react-pdf/renderer";

// PDF elements use React PDF styles rather than HTML or Tailwind classes.
// Numeric dimensions such as padding and font size are measured in points.
export const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 10,
    fontFamily: "Noto Sans",
    lineHeight: 1.4,
    color: "#111827",
  },
  brand: {
    fontSize: 10,
    color: "#6b7280",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    // Override the inherited line height for this larger text.
    lineHeight: 1.3,
    marginBottom: 10,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
    paddingBottom: 14,
    marginBottom: 18,
  },
  nickname: { fontSize: 10, lineHeight: 1.5, color: "#6b7280" },
  heading: {
    fontSize: 13,
    lineHeight: 1.4,
    fontWeight: 700,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  section: { marginBottom: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  row: {
    width: "50%",
    paddingRight: 14,
    paddingBottom: 12,
  },
  label: {
    color: "#6b7280",
    marginBottom: 2,
  },
  notes: { marginTop: 10 },
  footer: {
    marginTop: 22,
    borderTopWidth: 1,
    borderTopColor: "#d1d5db",
    paddingTop: 10,
    fontSize: 8,
    color: "#6b7280",
  },
});
