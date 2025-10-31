export const metadata = {
  title: 'Meet - Full Stack Developer',
  description: 'Portfolio of Meet, a passionate Full Stack Developer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
