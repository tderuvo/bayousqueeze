import "./globals.css";

export const metadata = {
  title: "Bayou Squeeze — Real Meat. No Prep. Just Squeeze.",
  description: "Squeezeable Cajun meat paste. Bold Southern flavor, instant protein. Squeeze it on anything.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
