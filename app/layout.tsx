import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Voice Call Recorder — Auto-Transcription for Remote Teams",
  description: "Record Discord voice channels and generate searchable transcripts with speaker identification. Perfect for remote teams using Discord for work."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3fffec77-1b2d-4df5-8819-ded95e1b4e47"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
