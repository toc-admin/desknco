export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  {/* NavBar i Footer dolaze ovdje pri portanju komponenti */}
  return <div className="bg-white" id="main-container">{children}</div>;
}
