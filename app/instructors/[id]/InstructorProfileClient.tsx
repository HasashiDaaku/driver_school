"use client";

import { Instructor } from "@/lib/data/instructors";
import InstructorProfile from "@/components/instructors/InstructorProfile";
import VideoModal from "@/components/instructors/VideoModal";
import { useInstructorStore } from "@/store/instructorStore";

interface Props {
  instructor: Instructor;
}

export default function InstructorProfileClient({ instructor }: Props) {
  const { videoModalOpen, setVideoModalOpen, selectedInstructor } = useInstructorStore();

  return (
    <>
      <InstructorProfile instructor={instructor} />
      {selectedInstructor && (
        <VideoModal
          isOpen={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
          instructor={selectedInstructor}
        />
      )}
    </>
  );
}
