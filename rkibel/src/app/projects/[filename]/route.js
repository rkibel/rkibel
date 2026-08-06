const retiredProjectPdfs = new Set([
  "aot-vs-jit-deep-learning.pdf",
  "pointer-object-centered-ar.pdf",
  "semantic-3d-reconstruction-multi-robot.pdf",
  "temporally-aware-bionic-vision.pdf",
]);

export async function GET(_request, { params }) {
  const { filename } = await params;
  const retired = retiredProjectPdfs.has(filename);

  return new Response(retired ? "This project document is no longer public." : "Not found.", {
    status: retired ? 410 : 404,
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=86400",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, noarchive, nosnippet",
    },
  });
}
