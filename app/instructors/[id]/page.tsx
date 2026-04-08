import { notFound } from "next/navigation";
import { instructors } from "@/lib/data/instructors";
import InstructorProfileClient from "./InstructorProfileClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return instructors.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const instructor = instructors.find((i) => i.id === id);
  if (!instructor) return {};
  return {
    title: `${instructor.name} — Apex Drive Academy`,
    description: instructor.bio.slice(0, 160),
  };
}

export default async function InstructorPage({ params }: PageProps) {
  const { id } = await params;
  const instructor = instructors.find((i) => i.id === id);
  if (!instructor) notFound();

  return (
    <div className="section-padding bg-brand-dark min-h-screen">
      <InstructorProfileClient instructor={instructor} />
    </div>
  );
}
