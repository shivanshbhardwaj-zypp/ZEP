// Without the form link the site would look fine but save nothing, so stop here.
if (!process.env.NEXT_PUBLIC_SHEET_URL) throw new Error("Set NEXT_PUBLIC_SHEET_URL (see .env.example)");

// Static export: upload out/ to any static host. Set basePath if it lives under a sub-path, e.g. "/zep".
export default { output: "export", trailingSlash: true, basePath: process.env.BASE_PATH || "", images: { unoptimized: true } };
