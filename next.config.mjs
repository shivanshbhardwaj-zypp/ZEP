// Static export: upload out/ to any static host. Set basePath if it lives under a sub-path, e.g. "/zep".
export default { output: "export", basePath: process.env.BASE_PATH || "", images: { unoptimized: true } };
