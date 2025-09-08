export const metadata = {
  title: "Suncoast Home Lists",
  description: "Exclusive Boca Raton buyer lists — new construction, price drops, and incentives.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial' }}>
        {children}
      </body>
    </html>
  );
}
