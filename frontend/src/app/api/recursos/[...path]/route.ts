import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const pathSegments = resolvedParams.path;
    
    if (!pathSegments || pathSegments.length === 0) {
      return NextResponse.json({ error: "No file specified" }, { status: 400 });
    }

    const fileName = pathSegments.join("/");
    
    // Construct file path - public/recursos/
    const filePath = join(process.cwd(), "public", "recursos", fileName);
    
    // Basic security: prevent directory traversal
    const normalizedPath = join(filePath);
    const baseDir = join(process.cwd(), "public", "recursos");
    
    if (!normalizedPath.startsWith(baseDir)) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    const fileBuffer = await readFile(normalizedPath);
    
    // Determine MIME type based on file extension
    let mimeType = "application/octet-stream";
    if (fileName.endsWith(".pdf")) {
      mimeType = "application/pdf";
    } else if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg")) {
      mimeType = "image/jpeg";
    } else if (fileName.endsWith(".png")) {
      mimeType = "image/png";
    } else if (fileName.endsWith(".gif")) {
      mimeType = "image/gif";
    }

    console.log(`[PDF Handler] Serving ${fileName} (${fileBuffer.length} bytes) as ${mimeType}`);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Length": fileBuffer.length.toString(),
        "Content-Disposition": `inline; filename="${fileName}"`,
        "Cache-Control": "public, max-age=3600, immutable",
        "Access-Control-Allow-Origin": "*",
        "Accept-Ranges": "bytes",
      },
    });
  } catch (error) {
    console.error("[PDF Handler] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "File not found" },
      { status: 404 }
    );
  }
}
