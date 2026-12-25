import React from "react";
import { Bot, Camera, Landmark, TrendingUp } from "lucide-react";

interface ProjectCardProps {
  caseLabel: string;
  title: string;
  description: string[];
  results: string[];
  stack: string[];
  resultsLabel: string;
  technologiesLabel: string;
  index: number;
}

const icons = [TrendingUp, Bot, Landmark, Camera];

const ProjectCard: React.FC<ProjectCardProps> = ({ caseLabel, title, description, results, stack, resultsLabel, technologiesLabel, index }) => {
  const Icon = icons[index] ?? TrendingUp;

  const lead = [2, 0, 0, 0][index];

  return (
    <article className="grid items-center gap-8 border-t border-[var(--line)] py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
      <div>
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--cobalt)]">
          <Icon size={20} />{caseLabel} 0{index + 1}
        </div>
        <h3 className="max-w-xl text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[2.65rem]">{title}</h3>
        <div className="body-copy mt-6 space-y-4 text-base leading-relaxed text-black/70">
          {description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className="mb-3 mt-8 font-mono text-[11px] uppercase tracking-widest text-black/60">{technologiesLabel}</p>
        <div className="flex flex-wrap gap-2">
          {stack.map(tech => <span key={tech} className="rounded-full border border-black/15 px-3 py-1.5 text-xs font-medium">{tech}</span>)}
        </div>
      </div>
      <div className="case-results relative isolate overflow-hidden rounded-[1.75rem] bg-[var(--cobalt)] p-6 text-white sm:p-10">
        <svg aria-hidden="true" viewBox="0 0 180 90" className="absolute right-0 top-0 -z-10 w-2/5 max-w-52 text-white/30" fill="none" stroke="currentColor">
          {Array.from({ length: 14 }, (_, i) => (
            <ellipse key={i} cx="135" cy="0" rx="88" ry="35" transform={`rotate(${i * 3 - 44 + index * 14} 135 0)`} />
          ))}
        </svg>
        <h4 className="mb-6 font-mono text-xs uppercase tracking-widest text-white/90">{resultsLabel}</h4>
        <p className="mb-7 text-balance text-3xl font-semibold leading-[1.1] tracking-[-.04em] sm:text-4xl">{results[lead]}</p>
        <ul className="divide-y divide-white/25 border-t border-white/25">
          {results.map((result, i) => i !== lead && <li key={result} className="py-4 text-[15px] leading-relaxed last:pb-0">{result}</li>)}
        </ul>
      </div>
    </article>
  );
};

export default ProjectCard;
