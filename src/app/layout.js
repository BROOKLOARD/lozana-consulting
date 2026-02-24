export const metadata = {
  title: "LOZANA Consulting",
  description: "Project Management & PMO Advisory",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}