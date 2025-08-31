import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb"; // your MongoDB connection

export async function POST(req: NextRequest) {
  try {
    const { title, json } = await req.json();

    if (!title || !json) {
      return NextResponse.json({ error: "Missing title or json" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("surveyDB");

    await db.collection("surveys").insertOne({
      title,
      json,
      createdAt: new Date(),
    });

    return NextResponse.json({ message: "Survey saved successfully!" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to save survey" }, { status: 500 });
  }
}
