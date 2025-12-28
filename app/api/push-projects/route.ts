import { NextResponse } from "next/server";
import projects from "../../data/projectsData.json";
import { PushProject } from "@/app/projects/types";

export async function POST() {
  try {
    for (const project of projects as PushProject[]) {
      const res = await fetch(process.env.STRAPI_URL!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.STRAPI_TOKEN}`,
        },
        body: JSON.stringify({
          data: project,
        }),
      });

      if (!res.ok) {
        throw new Error(`Failed to push ${project.title}`);
      }
    }

    return NextResponse.json({
      success: true,
      message: "All projects pushed to Strapi",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
