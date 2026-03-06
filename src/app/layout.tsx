import { CartProvider } from "@/components/CartContext";
import "./globals.css"; // <--- Yeh line add karni hai

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}