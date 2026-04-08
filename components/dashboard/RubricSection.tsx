"use client";

import { CheckCircle, XCircle, Circle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { RubricCategory, RubricItem } from "@/lib/data/rubric";
import { RubricItemState } from "@/lib/data/studentProgress";

interface RubricItemRowProps {
  item: RubricItem;
  state: RubricItemState;
}

function RubricItemRow({ item, state }: RubricItemRowProps) {
  const [expanded, setExpanded] = useState(false);

  const icon =
    state === "pass" ? (
      <CheckCircle className="w-4 h-4 text-brand-green flex-shrink-0" />
    ) : state === "fail" ? (
      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
    ) : (
      <Circle className="w-4 h-4 text-gray-500 flex-shrink-0" />
    );

  return (
    <div
      className={`border-b border-white/5 last:border-0 ${
        state === "fail" ? "bg-red-500/5" : ""
      }`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-start gap-3 p-3 text-left hover:bg-white/5 transition-colors rounded"
      >
        {icon}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-medium ${
                state === "pass"
                  ? "text-white"
                  : state === "fail"
                  ? "text-red-300"
                  : "text-gray-400"
              }`}
            >
              {item.label}
            </span>
            {item.weight === 2 && (
              <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0">
                Critical
              </span>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="px-10 pb-3">
          <p className="text-gray-400 text-xs leading-relaxed italic border-l-2 border-brand-orange/40 pl-3">
            "{item.testCriteria}"
          </p>
        </div>
      )}
    </div>
  );
}

interface RubricSectionProps {
  category: RubricCategory;
  rubricState: Record<string, RubricItemState>;
}

/**
 * RubricSection — Feature 2: State-Rubric Readiness Tracker
 * Renders a collapsible category of rubric items with pass/fail/pending states.
 */
export default function RubricSection({ category, rubricState }: RubricSectionProps) {
  const [collapsed, setCollapsed] = useState(false);

  const passed = category.items.filter(
    (i) => rubricState[i.id] === "pass"
  ).length;
  const failed = category.items.filter(
    (i) => rubricState[i.id] === "fail"
  ).length;
  const total = category.items.length;
  const passPercent = Math.round((passed / total) * 100);

  return (
    <div className="glass-card border border-white/8 border-l-4 border-l-brand-orange overflow-hidden shadow-md group">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="text-left">
            <h3 className="text-white font-bold text-sm">{category.name}</h3>
            <p className="text-gray-500 text-xs mt-0.5">{category.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {/* Progress summary pills */}
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="text-brand-green font-semibold">{passed} pass</span>
            {failed > 0 && (
              <span className="text-red-400 font-semibold">{failed} fail</span>
            )}
            <span className="text-gray-500">{total - passed - failed} pending</span>
          </div>
          {/* Mini progress bar */}
          <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-green rounded-full transition-all duration-500"
              style={{ width: `${passPercent}%` }}
            />
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
              collapsed ? "" : "rotate-180"
            }`}
          />
        </div>
      </button>

      {!collapsed && (
        <div className="border-t border-white/10">
          {category.items.map((item) => (
            <RubricItemRow
              key={item.id}
              item={item}
              state={rubricState[item.id] ?? "pending"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
