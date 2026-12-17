export const metadata = { title: "Huỳnh Ngọc Thành Long" };

// Trang gốc "/" chỉ chuyển người xem sang /ja/ (tiếng Nhật là ngôn ngữ chính).
export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>{children}</body>
    </html>
  );
}
