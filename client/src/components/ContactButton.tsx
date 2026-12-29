import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ContactButtonProps {
  icon: React.ReactNode;
  /** 이름. 정사각형 칸에서 두 줄로 나누려면 배열로 적습니다. 예: ["리프레임", "평생교육원"] */
  label: string | string[];
  /** 이름 아래 작은 설명. 정사각형 칸에서 두 줄로 나누려면 배열로 적습니다 */
  subLabel?: string | string[];
  /** 연결할 주소. 비워 두면 누를 수 없는 칸이 됩니다 (준비 중인 항목) */
  href?: string;
  /** 오른쪽에 붙는 작은 표시. 예: "준비 중" (가로로 긴 칸에서만 보입니다) */
  badge?: string;
  delay?: number;
  /** 아이콘 동그라미 색 (종이 명함의 주황→갈색 단계에서 고릅니다) */
  iconColor?: string;
  /** square = 정사각형 칸(3열 격자용) · row = 가로로 긴 칸 */
  shape?: "square" | "row";
  /** 가로로 긴 칸을 좁은 자리에 넣을 때 true (여백·아이콘을 줄이고 화살표를 뺍니다) */
  compact?: boolean;
  /** dark = 진한 바탕(연락하기) · accent = 명함의 주황→갈색 바탕(가장 눈에 띄어야 하는 칸) */
  tone?: "light" | "dark" | "accent";
  /** 새 창으로 열지 않을 때 false (메일 쓰기 등) */
  newTab?: boolean;
  className?: string;
}

export function ContactButton({
  icon,
  label,
  subLabel,
  href,
  badge,
  className,
  delay = 0,
  iconColor = "#302C2D",
  shape = "square",
  tone = "light",
  compact = false,
  newTab = true,
}: ContactButtonProps) {
  const lines = Array.isArray(label) ? label : [label];
  const subLines = subLabel ? (Array.isArray(subLabel) ? subLabel : [subLabel]) : [];
  const dark = tone === "dark";
  const accent = tone === "accent";
  const onColor = dark || accent; // 바탕이 진해서 글자를 밝게 써야 하는 칸
  const square = shape === "square";
  const Tag = href ? motion.a : motion.div;
  const linkProps = href
    ? { href, ...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : {};

  return (
    <Tag
      {...linkProps}
      aria-label={badge ? `${lines.join(" ")} (${badge})` : lines.join(" ")}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={cn(
        "group flex w-full rounded-2xl border",
        href && "transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0",
        square
          ? "aspect-square flex-col items-center justify-center gap-1 px-0.5"
          : compact
            ? "items-center px-3 py-3"
            : "items-center px-4 py-3.5",
        dark
          ? "border-[#302C2D] bg-[#302C2D] hover:bg-[#3D3839]"
          : accent
            ? "border-transparent bg-gradient-to-r from-[#F68944] via-[#F3672D] to-[#D74921] shadow-[0_10px_24px_-12px_rgba(215,73,33,0.7)]"
            : href
            ? "border-[#E9E3D0] bg-white/70 hover:border-[#D9D1B8] hover:bg-white"
            : "border-dashed border-[#D9D1B8] bg-transparent",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full",
          square ? "h-7 w-7" : compact ? "h-9 w-9" : "h-10 w-10"
        )}
        style={{ backgroundColor: iconColor }}
      >
        {icon}
      </div>

      {square ? (
        <span className="flex flex-col items-center text-center">
          <span
            className={cn(
              "text-[15px] leading-[1.2] font-bold tracking-[-0.03em]",
              onColor ? "text-[#FAF8ED]" : "text-[#302C2D]"
            )}
          >
            {lines.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </span>
          {subLines.length > 0 && (
            <span
              className={cn(
                "mt-1 text-[11px] leading-[1.25] font-medium tracking-[-0.02em]",
                onColor ? "text-[#FAF8ED]/75" : "text-[#8D8B8B]"
              )}
            >
              {subLines.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </span>
          )}
        </span>
      ) : (
        <>
          <div
            className={cn(
              "flex min-w-0 flex-col items-start text-left",
              compact ? "ml-2.5" : "ml-4"
            )}
          >
            <span
              className={cn(
                accent
                  ? "text-[18px] font-bold"
                  : compact
                    ? "whitespace-nowrap text-[15px] font-bold tracking-[-0.03em]"
                    : "text-[16px] font-bold",
                onColor ? "text-white" : "text-[#302C2D]"
              )}
            >
              {lines.join(" ")}
            </span>
            {subLines.length > 0 && (
              <span
                className={cn(
                  "mt-0.5 max-w-full truncate text-[12px]",
                  onColor ? "text-white/85" : "text-[#8D8B8B]"
                )}
              >
                {subLines.join(" ")}
              </span>
            )}
          </div>
          {badge ? (
            <span
              className={cn(
                "ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                onColor ? "bg-white/25 text-white" : "bg-[#F1EDDD] text-[#8D8B8B]"
              )}
            >
              {badge}
            </span>
          ) : compact ? null : (
            <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#B9B6AC] transition-colors group-hover:text-[#F3672D]" />
          )}
        </>
      )}
    </Tag>
  );
}
