import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const FILE_PATH = path.join(process.cwd(), "rfq_submissions.json");

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.company || !data.name || !data.email || !data.phone) {
      return NextResponse.json(
        { error: "Missing required contact parameters." },
        { status: 400 }
      );
    }

    // Read existing database logs
    let inquiries = [];
    try {
      const fileData = await fs.readFile(FILE_PATH, "utf-8");
      inquiries = JSON.parse(fileData);
    } catch (e) {
      // File does not exist yet or is empty
    }

    // Push new inquiry
    const rfqId = "RFQ-" + Date.now();
    const newInquiry = {
      id: rfqId,
      date: new Date().toISOString(),
      product: data.product || "General Process Consultation",
      company: data.company,
      name: data.name,
      email: data.email,
      phone: data.phone,
      volume: data.volume || "",
      viscosity: data.viscosity || "",
      comments: data.comments || "",
      status: "New",
    };

    inquiries.push(newInquiry);

    // Save back to local JSON file
    await fs.writeFile(FILE_PATH, JSON.stringify(inquiries, null, 2), "utf-8");

    return NextResponse.json(
      { success: true, id: rfqId, message: "Lead recorded in database log." },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API RFQ submission error:", error);
    return NextResponse.json(
      { error: "Internal server processing failure." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("x-admin-passphrase");
    const secretPass = process.env.ADMIN_PASSPHRASE || "UniqueMixers1979";

    if (authHeader !== secretPass) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const fileData = await fs.readFile(FILE_PATH, "utf-8");
    return NextResponse.json(JSON.parse(fileData));
  } catch (error) {
    // Return empty list if no file exists
    return NextResponse.json([]);
  }
}

export async function PUT(request: Request) {
  try {
    const authHeader = request.headers.get("x-admin-passphrase");
    const secretPass = process.env.ADMIN_PASSPHRASE || "UniqueMixers1979";

    if (authHeader !== secretPass) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const data = await request.json();
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: "Invalid data format" }, { status: 400 });
    }

    await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Server write error" }, { status: 500 });
  }
}
