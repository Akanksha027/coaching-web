// app/layout.tsx
import './globals.css'
// import Navbar from './components/Navbar'
import { ReactNode } from 'react'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className='bg-white'>
        {/* <Navbar /> */}
        {children}
      </body>
    </html>
  )
}
