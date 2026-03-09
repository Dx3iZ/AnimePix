import "@/app/globals.css"
import "antd/dist/reset.css"

export const metadata = {
  title: "AnimePix",
  description: "Upload or paste an image to find anime scene",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
          {children}
      </body>
    </html>
  )
}