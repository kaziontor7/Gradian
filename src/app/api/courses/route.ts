import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise;
    const db = client.db("gradian");
    const courses = await db.collection("courses").find({}).toArray();
    
    return NextResponse.json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error);
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // Only authenticated users can add a course (or admins, but for now we check auth)
    // Wait, Better Auth doesn't have getServerSession natively exposed the same way as NextAuth without a helper.
    // We can use the auth.api.getSession
    const session = await auth.api.getSession({
      headers: request.headers
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();
    
    // Basic validation
    if (!data.title || !data.category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("gradian");
    
    const newCourse = {
      ...data,
      instructorId: session.user.id,
      instructor: session.user.name || "Instructor",
      rating: data.rating !== undefined ? Number(data.rating) : 5.0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection("courses").insertOne(newCourse);
    
    revalidatePath("/courses");
    
    return NextResponse.json({ success: true, courseId: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error("Error adding course:", error);
    return NextResponse.json({ error: "Failed to add course" }, { status: 500 });
  }
}
