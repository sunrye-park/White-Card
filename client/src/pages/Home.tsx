import { useEffect } from "react";
import { motion } from "framer-motion";
import { Award, Mail } from "lucide-react";
import { ContactButton } from "@/components/ContactButton";
import { useTrackVisitor } from "@/hooks/use-visitors";
// 캐릭터 그림(상반신). 받은 원본 전신은 attached_assets/character_*_standing.webp, _sitting.webp
import characterEdu from "@assets/character_edu_half.webp";
import characterVideo from "@assets/character_video_half.webp";
// 법인 홈페이지(re-frame.kr)와 교육원(edu.re-frame.kr)의 파비콘 — 두 사이트가 같은 파일을 씁니다
import reframeFavicon from "@assets/reframe-favicon.png";
// 리프레임뉴스(news.re-frame.kr)의 파비콘
import newsFavicon from "@assets/reframe-news-favicon.svg";
// 인스타그램(@reframe_ai_) 프로필 로고 — 흰 바탕을 투명하게 만든 것
import instaLogo from "@assets/reframe-insta-logo.png";
// 유튜브 채널 「모두의쌤」 로고 — 받은 그림에서 원만 잘라 바깥을 투명하게 만든 것 (원본은 youtube-modussaem-logo_original.png)
import youtubeLogo from "@assets/youtube-modussaem-logo.png";
// 프레임뷰미디어 로고 전체 (화면용으로 줄인 것. 받은 원본은 frameview-logo_original.png)
import frameviewLogo from "@assets/frameview-logo.png";

/* ------------------------------------------------------------------
   글·주소는 아래 칸에서 고칩니다. (종이 명함과 같은 내용으로 맞춤)
   색은 종이 명함에서 그대로 가져왔습니다.
     바탕 #FAF8ED · 글자 #302C2D · 회색 #8D8B8B
     주황→갈색 4단계 #F68944 #F3672D #D74921 #8A2D1B
------------------------------------------------------------------- */

const CONTACT_EMAIL = "so@re-frame.kr";
const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[전자명함] 문의드립니다")}`;

// 블로그는 전자명함에 넣지 않습니다 (2026-12-31 결정). 법인 홈페이지(re-frame.kr)에 블로그 세 곳이 모두 걸려 있습니다.

const STEPS = [
  { label: "요구분석", color: "#F68944" },
  { label: "과정설계", color: "#F3672D" },
  { label: "수업운영", color: "#D74921" },
  { label: "평가환류", color: "#8A2D1B" },
];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-extrabold tracking-tight text-[#302C2D] ${className}`}>
      Re<span className="text-[#F3672D]">:</span>Frame
    </span>
  );
}

/** 캐릭터 그림을 담는 둥근 틀.
    그림은 틀 폭에 맞춰 통째로 넣고 아래에 붙입니다 — 틀이 더 길어져도 좌우(머리카락·카메라)가 잘리지 않습니다. */
function CharacterFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={`flex aspect-[3/4] shrink-0 items-end overflow-hidden rounded-[22px] bg-gradient-to-b from-[#F7EBDD] to-[#F2DCC6] ${className}`}
    >
      <img src={src} alt={alt} className="block h-auto w-full" />
    </div>
  );
}

export default function Home() {
  const { mutate: trackVisitor } = useTrackVisitor();

  useEffect(() => {
    trackVisitor();
  }, [trackVisitor]);

  return (
    <div className="min-h-screen w-full bg-[#F1EDDD] flex justify-center px-3 py-4 sm:px-6 sm:py-10">
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md self-start rounded-[28px] border border-[#E9E3D0] bg-[#FAF8ED] shadow-[0_18px_50px_-24px_rgba(138,45,27,0.35)] overflow-hidden"
      >
        <div className="px-5 pt-6 pb-8 sm:px-7">
          {/* 머리: 로고 */}
          <motion.header {...fade(0.05)} className="flex items-center justify-between">
            <Logo className="text-xl" />
            <span className="text-[11px] font-medium text-[#8D8B8B]">
              (주)리프레임 · 리프레임 평생교육원
            </span>
          </motion.header>

          {/* 사람 */}
          <motion.section {...fade(0.12)} className="mt-6 flex items-center gap-5">
            <CharacterFrame src={characterEdu} alt="노트북을 든 박선례 캐릭터" className="w-[116px]" />
            <div className="min-w-0 text-left">
              <h1 className="text-[32px] leading-none font-bold tracking-tight text-[#302C2D]">
                박선례
              </h1>
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {STEPS.map((s) => (
                  <span
                    key={s.label}
                    className="h-[3px] w-6 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                ))}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed font-medium text-[#302C2D]">
                (주)리프레임 대표
                <br />
                리프레임 평생교육원 원장
              </p>
            </div>
          </motion.section>

          {/* 묶음 1 — AI 교육 (정사각형 3열) */}
          <motion.h2
            {...fade(0.2)}
            className="mt-9 text-left text-[22px] leading-snug font-bold tracking-tight text-[#302C2D]"
          >
            AI 교육을 설계하고 가르칩니다.
          </motion.h2>
          <motion.p
            {...fade(0.22)}
            className="mt-2 text-left text-[13px] font-semibold tracking-[-0.02em] text-[#302C2D]"
          >
            기업 · 공공기관 · 학교 · 직업훈련 · 평생교육
          </motion.p>

          {/* 민간자격 — 문장 바로 아래, 가장 눈에 띄는 칸.
              등록 전이라 「준비 중」. 등록되면 href에 자격 안내 주소를 넣고 badge를 바꿉니다 */}
          <div className="mt-4">
            <ContactButton
              shape="row"
              tone="accent"
              icon={<Award className="h-5 w-5 text-[#D74921]" />}
              iconColor="#FFFFFF"
              label="민간자격 발급"
              subLabel="양성 과정 연계"
              badge="준비 중"
              delay={0.24}
            />
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2">
            <ContactButton
              href="https://re-frame.kr/?utm_source=ecard&utm_medium=referral"
              icon={
                <img
                  src={reframeFavicon}
                  alt=""
                  className="h-7 w-7 rounded-[6px] object-cover"
                />
              }
              iconColor="transparent"
              label="(주)리프레임"
              subLabel={["교육설계", "위탁교육"]}
              delay={0.26}
            />
            <ContactButton
              href="https://edu.re-frame.kr/"
              icon={
                // 교육원(edu.re-frame.kr)의 파비콘은 법인 것과 같은 파일입니다
                <img
                  src={reframeFavicon}
                  alt=""
                  className="h-7 w-7 rounded-[6px] object-cover"
                />
              }
              iconColor="transparent"
              label={["리프레임", "평생교육원"]}
              subLabel="교육과정 안내"
              delay={0.3}
            />
            <ContactButton
              href="https://news.re-frame.kr/"
              icon={
                <img
                  src={newsFavicon}
                  alt=""
                  className="h-7 w-7 rounded-[6px] object-cover"
                />
              }
              iconColor="transparent"
              label="리프레임뉴스"
              subLabel={["로컬 · 교육", "전문 뉴스"]}
              delay={0.34}
            />
            <ContactButton
              href="https://www.instagram.com/reframe_ai_/"
              icon={<img src={instaLogo} alt="" className="h-7 w-7 object-contain" />}
              iconColor="transparent"
              label="인스타그램"
              subLabel="@reframe_ai_"
              delay={0.38}
            />
            {/* 유튜브 채널 「모두의쌤」 — 받은 공유 주소에서 추적용 꼬리(?si=…)는 뺐습니다 */}
            <ContactButton
              href="https://www.youtube.com/channel/UCWtUgweCiNgX5kiNLGovRwQ"
              icon={<img src={youtubeLogo} alt="" className="h-7 w-7 object-contain" />}
              iconColor="transparent"
              label="유튜브"
              subLabel="모두의쌤"
              delay={0.42}
            />
            <ContactButton
              href={CONTACT_HREF}
              newTab={false}
              tone="dark"
              icon={<Mail className="h-4 w-4 text-[#302C2D]" />}
              iconColor="#FAF8ED"
              label="연락하기"
              subLabel="메일 보내기"
              delay={0.46}
            />
          </div>

          {/* 묶음 2 — 영상. 왼쪽: 제목(한 줄) · 설명 · 프레임뷰미디어 로고 칸 / 오른쪽: 카메라 캐릭터.
              캐릭터 칸의 윗선을 제목 글자 윗선에, 아랫선을 로고 칸 아랫선에 맞춥니다.
              제목을 캐릭터 옆에 한 줄로 넣으려고, 글자 크기를 "캐릭터 옆에 남는 폭에 꽉 차는 크기"로 계산합니다
              (남는 폭 = 화면 폭 − 194px, 글자 폭 = 크기 × 9.95). 375px 폭에서 약 18px, 412px 이상에서 22px(교육 제목과 같음).
              캐릭터 칸을 키우면 그만큼 제목 글자가 작아집니다. */}
          <motion.section
            {...fade(0.52)}
            className="mt-9 flex items-stretch gap-2 border-t border-[#E9E3D0] pt-7"
          >
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3.5">
              <div className="text-left">
                <h2 className="text-[length:clamp(16px,calc((100vw_-_194px)_/_9.95),22px)] leading-snug font-bold tracking-tight text-[#302C2D] min-[360px]:whitespace-nowrap">
                  영상을 기획하고 만듭니다.
                </h2>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-[13px] font-semibold tracking-[-0.02em] text-[#302C2D]">
                  <span className="whitespace-nowrap">기획-촬영-편집</span>
                  <span className="text-[#B9B6AC]">/</span>
                  <span className="whitespace-nowrap">AI생성</span>
                </p>
              </div>
              {/* 프레임뷰미디어 — 로고 전체를 그대로 넣은 칸 */}
              <motion.a
                href="https://frameview-media.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="프레임뷰미디어 홈페이지"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.58, ease: "easeOut" }}
                className="flex w-full items-center rounded-2xl border border-[#E9E3D0] bg-white/70 px-3 py-3.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#D9D1B8] hover:bg-white active:translate-y-0"
              >
                <img src={frameviewLogo} alt="프레임뷰미디어" className="w-full" />
              </motion.a>
            </div>
            <CharacterFrame
              src={characterVideo}
              alt="카메라를 든 박선례 캐릭터"
              className="mt-[5px] w-[118px]"
            />
          </motion.section>

          {/* 꼬리 */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-10 flex flex-col items-center gap-2"
          >
            <p className="text-[13px] font-medium text-[#302C2D]">
              배움으로 새로운 가능성을 열다.
            </p>
            <p className="text-[11px] text-[#B9B6AC]">
              © {new Date().getFullYear()} Re:Frame
            </p>
          </motion.footer>
        </div>
      </motion.main>
    </div>
  );
}
