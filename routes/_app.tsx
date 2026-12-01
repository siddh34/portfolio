import { type PageProps } from "$fresh/server.ts";

export default function App({ Component }: PageProps) {
  return (
    <html>
      <head>
        <meta charset="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
        <title>Siddharth Sutar</title>
        <link rel="stylesheet" href="/styles.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
							try {
								const savedTheme = localStorage.getItem("theme");
								const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
								if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
									document.documentElement.classList.add("dark");
								}
							} catch (_) {}
						`,
          }}
        />
      </head>
      <body>
        <Component />
      </body>
    </html>
  );
}
