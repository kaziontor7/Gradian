import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db("gradian");
    
    // Find all enrollments for the logged-in user
    const enrollments = await db.collection("enrollments").find({
      userId: session.user.id
    }).toArray();
    
    return NextResponse.json(enrollments);
  } catch (error) {
    console.error("Error fetching enrollments:", error);
    return NextResponse.json({ error: "Failed to fetch enrollments" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId } = await request.json();
    
    if (!courseId) {
      return NextResponse.json({ error: "courseId is required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("gradian");
    
    // Check if already enrolled
    const existing = await db.collection("enrollments").findOne({
      userId: session.user.id,
      courseId
    });

    if (existing) {
      return NextResponse.json({ error: "Already enrolled in this course" }, { status: 409 });
    }

    const result = await db.collection("enrollments").insertOne({
      userId: session.user.id,
      courseId,
      enrolledAt: new Date()
    });

    revalidatePath("/items/manage/student");
    
    return NextResponse.json({ success: true, enrollmentId: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error("Error adding enrollment:", error);
    return NextResponse.json({ error: "Failed to enroll" }, { status: 500 });
  }
}
