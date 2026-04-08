"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Video } from "lucide-react";
import { Instructor } from "@/lib/data/instructors";
import StyleTag from "./StyleTag";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  instructor: Instructor;
}

export default function VideoModal({ isOpen, onClose, instructor }: VideoModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-card border border-white/20 w-full max-w-lg">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black"
                    style={{ backgroundColor: instructor.avatarBg }}
                  >
                    {instructor.avatarInitials}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base">
                      {instructor.name}
                    </h3>
                    <p className="text-gray-400 text-xs">{instructor.title}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video placeholder */}
              <div className="mx-5 my-4 rounded-xl bg-brand-slate/60 border border-white/10 overflow-hidden">
                <div className="aspect-video flex flex-col items-center justify-center gap-3 p-8">
                  <div className="w-16 h-16 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center">
                    <Video className="w-7 h-7 text-brand-orange" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-semibold mb-1">
                      Intro Video Coming Soon
                    </p>
                    <p className="text-gray-400 text-sm">
                      {instructor.firstName}'s 15-second profile video will appear here.
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                      In production: powered by Mux video streaming
                    </p>
                  </div>
                </div>
              </div>

              {/* Bio + Tags */}
              <div className="px-5 pb-5">
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {instructor.bio}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {instructor.tags.map((tag) => (
                    <StyleTag key={tag} label={tag} size="md" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
