import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'
import { ThemeProvider } from '~/context/ThemeContext'
import Navbar from '~/components/Navbar'
import './app.css'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        {/* Script anti-flicker: aplica el tema ANTES de que React hidrate */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('rpg-theme') || 'dark';
                  if (theme === 'light') {
                    document.documentElement.classList.add('light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </ThemeProvider>
  )
}

export function ErrorBoundary({ error }: { error: unknown }) {
  let message = 'Oops!'
  let details = 'Algo salió mal en la mazmorra.'

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Error'
    details = error.status === 404 ? 'Esta sala no existe.' : error.statusText || details
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-4xl font-bold" style={{ color: 'var(--color-accent)' }}>{message}</h1>
      <p className="mt-2" style={{ color: 'var(--color-text-muted)' }}>{details}</p>
    </main>
  )
}