import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path: routeSegments = [] } = await params;
  const root = path.resolve(process.cwd(), "prototypes");
  const targetPath = path.resolve(root, ...routeSegments);
  const relativeToRoot = path.relative(root, targetPath);

  if (!relativeToRoot || relativeToRoot.startsWith("..") || path.isAbsolute(relativeToRoot)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const fileContents = await fs.readFile(targetPath);
    const ext = path.extname(targetPath).toLowerCase();

    let contentType = "application/octet-stream";
    if (ext === ".html") contentType = "text/html; charset=utf-8";
    else if (ext === ".css") contentType = "text/css; charset=utf-8";
    else if (ext === ".js") contentType = "application/javascript; charset=utf-8";

    return new NextResponse(fileContents, {
      status: 200,
      headers: {
        "content-type": contentType,
        "cache-control": "no-store",
      },
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
