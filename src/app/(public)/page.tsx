import Link from "next/link";
import Image from "next/image";
import {
  PhoneCall,
  Landmark,
  ShieldAlert,
  Users,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
} from "lucide-react";
import { Pill } from "@/components/marketing/pill";
import { StatCard } from "@/components/marketing/stat-card";
import { FlowBox } from "@/components/marketing/flow-box";
import { FlowArrow } from "@/components/marketing/flow-arrow";
import { DecisionDiamond } from "@/components/marketing/decision-diamond";
import { Timeline } from "@/components/marketing/timeline";
import { ApiRow } from "@/components/marketing/api-row";
import { AudienceCard } from "@/components/marketing/audience-card";
import { HeroRadarBar } from "@/components/marketing/hero-radar-bar";
import { ScrollRevealManifesto } from "@/components/marketing/scroll-reveal-manifesto";
import { FamilyDiagram } from "@/components/family/family-diagram";
import { TranscriptPanel } from "@/components/check/transcript-panel";
import { ActionRow } from "@/components/check/action-row";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-black text-white">
      {/* ================================================================= */}
      {/* SECTION 1: PROTECT YOUR FAMILY HERO WITH ANIMATED WAVE            */}
      {/* ================================================================= */}
      <section className="relative flex min-h-[86vh] items-center justify-center overflow-hidden bg-black py-24 sm:py-32">
        {/* Flowing animated satin wave backdrop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src="/images/cta-wave-dark.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80 animate-wave-drift"
          />
          <Image
            src="/images/cta-wave-dark.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35 mix-blend-screen animate-wave-counter"
          />
          <div className="absolute inset-x-[-20%] top-1/2 -translate-y-1/2 h-64 bg-[radial-gradient(ellipse_at_center,rgba(163,230,53,0.24)_0%,transparent_65%)] blur-2xl animate-wave-glow" />
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black"
          aria-hidden="true"
        />

        <div className="relative z-10 container-vaanix flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          <div className="flex size-14 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-black shadow-lg">
            <Image
              src="/images/truly-logo.jpg"
              alt="Truly logo"
              width={56}
              height={56}
              className="h-full w-full object-cover scale-125"
            />
          </div>

          <Pill className="border-teal/40 bg-teal-tint text-teal">AI IN CYBERSECURITY · REAL-TIME CALL SHIELD</Pill>

          <h1 className="h1-hero text-white">
            <span className="font-editorial text-[1.12em]">Protect Your </span>
            <span className="font-editorial text-teal text-[1.12em]">Family</span>
          </h1>

          <p className="body-large text-white/80 max-w-2xl leading-relaxed">
            Step inside Truly — catch AI voice-clone scams during the call before the money moves.
            Truly listens to seconds 5 to 15, verifies vocal authenticity, and alerts your family on Telegram in real time.
          </p>

          {/* Hero Radar Search Bar + Primary Actions */}
          <div className="w-full pt-2 space-y-5">
            <HeroRadarBar />

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <Button asChild size="lg" className="bg-[#A3E635] text-black hover:bg-[#BEF264] font-bold shadow-[0_0_32px_rgba(163,230,53,0.28)]">
                <Link href="/try">
                  Try a Live Check
                  <ArrowRight className="size-4 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/app">Open App Console</Link>
              </Button>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-white/65">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-teal" />
              10-Second Acoustic Analysis
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-teal" />
              Transparent Dual Scoring
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-teal" />
              Zero Call Audio Stored
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: 3-COLUMN REAL PHONE & THREAT SHOWCASE                   */}
      {/* (Matches Mindloop's "Search has changed. Have you?" 3-col layout) */}
      {/* ================================================================= */}
      <section className="section-padding bg-black border-t border-white/[0.06]">
        <div className="container-vaanix space-y-16">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <h2 className="h2-title text-white">
              Voice scams have <span className="font-editorial text-teal text-[1.12em]">changed.</span>
              <br />
              Has your defense?
            </h2>
            <p className="body-large text-white/60 leading-relaxed">
              Callers no longer sound like strangers. Using 3 seconds of harvested audio, scammers imitate
              sons, daughters, and cyber officers with panic-inducing accuracy.
            </p>
          </div>

          {/* 3 Realistic Phone & Threatening Message Visual Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-start">
            <div className="flex flex-col items-center text-center space-y-5">
              <div className="w-full max-w-[340px] aspect-[15/16] overflow-hidden rounded-2xl bg-black media-frame">
                <Image
                  src="/images/threat-call-phone.png"
                  alt="Realistic smartphone screen showing incoming spoofed call +91 98765 43210 flagged with AI Voice Detected 87/100"
                  width={1280}
                  height={1360}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="text-lg font-semibold text-white">Spoofed In-Call Voice</h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  Nes2Net-X inspects subtle spectral and vocoder anomalies during seconds 5 to 15 to flag cloned calls on screen.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-5">
              <div className="w-full max-w-[340px] aspect-[15/16] overflow-hidden rounded-2xl bg-black media-frame">
                <Image
                  src="/images/threat-scam-message.png"
                  alt="Realistic smartphone messaging screen displaying threatening Hindi and English accident and arrest extortion messages"
                  width={1280}
                  height={1360}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="text-lg font-semibold text-white">Threatening Coercion</h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  Matches Hindi, Hinglish, and English panic scripts — fake accidents, police custody, Aadhaar threats, and urgent UPI demands.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-5">
              <div className="w-full max-w-[340px] aspect-[15/16] overflow-hidden rounded-2xl bg-black media-frame">
                <Image
                  src="/images/threat-family-alert.png"
                  alt="Realistic smartphone lock screen showing Telegram bot family impersonation verification prompt"
                  width={1280}
                  height={1360}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="space-y-2 max-w-xs">
                <h3 className="text-lg font-semibold text-white">Out-of-Band Family Check</h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  Messages the impersonated relative directly on Telegram. One tap confirms &ldquo;No, it&apos;s a scam&rdquo; in under 5 seconds.
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-sm sm:text-base text-white/50 pt-4">
            When human ears miss 27% of deepfake speech, verification has to happen faster than panic.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: FLOATING DEVICE SHOWCASE + SCROLL-REVEAL MANIFESTO      */}
      {/* (Matches Mindloop's floating visual + illuminating text)           */}
      {/* ================================================================= */}
      <section className="section-padding bg-black">
        <div className="container-vaanix space-y-16">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-black">
            <Image
              src="/images/manifesto-phone-hero.png"
              alt="Realistic dual smartphones showing threatening WhatsApp scam extortion alongside Truly AI clone interception alert"
              width={1920}
              height={1280}
              className="w-full h-auto object-cover"
            />
          </div>

          <ScrollRevealManifesto
            statement="We're building a shield where every second counts — where parents hear the truth, families verify out-of-band in seconds, and no cloned voice ever empties a life's savings."
            subtext="A platform where 10-second Nes2Net-X acoustics, Hindi & Hinglish extortion parsing, and Telegram family verification work together — with zero full-call recording and transparent scoring."
          />
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: SOLUTION SHOWCASE + 4-COLUMN EDITORIAL GRID             */}
      {/* (Matches Mindloop's "SOLUTION / The platform for..." section)     */}
      {/* ================================================================= */}
      <section className="section-padding bg-black border-t border-white/[0.06]">
        <div className="container-vaanix space-y-14">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-teal">
              SOLUTION
            </p>
            <h2 className="h2-title text-white">
              The defense for
              <br />
              <span className="font-editorial text-teal text-[1.15em]">authentic</span> conversations
            </h2>
          </div>

          {/* Wide Dark Showcase Frame (Real-like phone & message progression) */}
          <div className="rounded-3xl border border-white/12 bg-[#060609] p-6 sm:p-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-white/10 bg-black">
                <Image
                  src="/images/phone-studio-dark.jpg"
                  alt="Matte dark smartphone resting on textured black slate under low-key studio lighting"
                  width={1400}
                  height={1050}
                  className="w-full h-56 sm:h-64 object-cover opacity-85"
                />
              </div>

              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-red/35 bg-red-tint px-3 py-1 text-xs font-semibold text-red-text">
                  <span>Transparent Risk Fusion · 0.70 × Voice + 0.30 × Text</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  Acoustic biometrics meet bilingual scam intelligence.
                </h3>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                  Truly evaluates a single 10-second audio window (seconds 5–15) through two independent engines
                  running in parallel. Only calls crossing <code className="font-mono text-white">risk ≥ 60</code> and{" "}
                  <code className="font-mono text-white">voice ≥ 50</code> escalate as <code className="font-mono text-red-text">AI_CLONE</code>;
                  clean audio is purged from memory immediately.
                </p>

                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div className="rounded-xl border border-white/10 bg-black/70 p-3.5">
                    <div className="text-xl sm:text-2xl font-bold tabular text-white">70%</div>
                    <div className="text-[11px] text-white/50 mt-0.5">Nes2Net-X Weight</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/70 p-3.5">
                    <div className="text-xl sm:text-2xl font-bold tabular text-white">30%</div>
                    <div className="text-[11px] text-white/50 mt-0.5">Whisper NLP Weight</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/70 p-3.5">
                    <div className="text-xl sm:text-2xl font-bold tabular text-teal">&lt; 5s</div>
                    <div className="text-[11px] text-white/50 mt-0.5">Family Confirmation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Crisp Editorial Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
            <div className="space-y-2.5 text-left">
              <h3 className="text-base font-semibold text-white">10-Second Acoustic Check</h3>
              <p className="text-sm text-white/55 leading-relaxed">
                Samples seconds 5–15 only, running Nes2Net-X spoof inference and faster-whisper transcription in parallel without recording full calls.
              </p>
            </div>

            <div className="space-y-2.5 text-left">
              <h3 className="text-base font-semibold text-white">Two-Way Family Alerts</h3>
              <p className="text-sm text-white/55 leading-relaxed">
                Matches claimed names (&ldquo;Mummy&rdquo;, &ldquo;Rahul&rdquo;) against your family circle and queries the real relative on Telegram instantly.
              </p>
            </div>

            <div className="space-y-2.5 text-left">
              <h3 className="text-base font-semibold text-white">Community Scam Radar</h3>
              <p className="text-sm text-white/55 leading-relaxed">
                Sub-300ms reputation lookup escalates numbers to potential scam once three distinct reporters flag impersonation in 24 hours.
              </p>
            </div>

            <div className="space-y-2.5 text-left">
              <h3 className="text-base font-semibold text-white">Golden-Hour Action</h3>
              <p className="text-sm text-white/55 leading-relaxed">
                Instant 1930 helpline dialing, SHA-256 evidence digests for state cyber cells, and pre-drafted bank fraud freeze requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5: VERIFIED SCALE & CITATIONS                             */}
      {/* ================================================================= */}
      <section className="section-padding bg-[#050507] border-t border-white/[0.06]">
        <div className="container-vaanix space-y-12">
          <div className="max-w-3xl space-y-3 text-left">
            <Pill>THE REALITY · VERIFIED CITATIONS</Pill>
            <h2 className="h2-title text-white">
              The AI Voice-Clone Threat in India
            </h2>
            <p className="body-large text-gray">
              Every statistic below comes directly from published threat intelligence surveys, parliamentary replies, and peer-reviewed academic studies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard
              value="47%"
              label="of Indian adults have faced, or know someone hit by, an AI voice scam (global average: 25%)"
              source="McAfee 'Artificial Impostor' Study, 7,054 participants"
              sourceUrl="https://digitalterminal.in/tech-companies/mcafee-reveals-47-of-indians-have-faced-ai-voice-scams"
              variant="teal"
            />
            <StatCard
              value="83%"
              label="of Indian victims lost money; 48% of them lost over ₹50,000 to fraud"
              source="McAfee Survey / Digital Terminal Report"
              sourceUrl="https://digitalterminal.in/tech-companies/mcafee-reveals-47-of-indians-have-faced-ai-voice-scams"
              variant="danger"
            />
            <StatCard
              value="3 sec"
              label="of audio was enough for an 85% voice match in security evaluations"
              source="McAfee Research & Testing"
              sourceUrl="https://digitalterminal.in/tech-companies/mcafee-reveals-47-of-indians-have-faced-ai-voice-scams"
              variant="teal"
            />
            <StatCard
              value="3×"
              label="Indians lost ₹22,845 crore to cyber fraud in 2024, up from ₹7,465 crore in 2023"
              source="Government reply in Lok Sabha, 22 Jul 2025"
              sourceUrl="https://scroll.in/latest/1084796/indians-lost-rs-22845-crore-to-cyber-fraud-in-2024-a-206-rise-from-previous-year-centre"
              variant="danger"
            />
            <StatCard
              value="27%"
              label="of deepfake speech samples were missed by people in a 529-person study, even after training"
              source="UCL, PLOS ONE Study, Aug 2023"
              sourceUrl="https://www.ucl.ac.uk/news/2023/aug/humans-unable-detect-over-quarter-deepfake-speech-samples"
              variant="teal"
            />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6: HOW THE 10-SECOND PIPELINE WORKS                       */}
      {/* ================================================================= */}
      <section className="section-padding bg-black border-t border-white/[0.06]">
        <div className="container-vaanix space-y-12">
          <div className="max-w-3xl space-y-3 text-left">
            <Pill>PIPELINE ARCHITECTURE</Pill>
            <h2 className="h2-title text-white">10 Seconds to Certainty</h2>
            <p className="body-large text-gray">
              Truly skips initial greetings, captures seconds 5 to 15, processes acoustics and transcript in parallel, and outputs a transparent risk verdict.
            </p>
          </div>

          <Timeline />

          <div className="flex flex-col lg:flex-row items-center justify-center gap-2 p-6 sm:p-8 rounded-2xl bg-[#07070A] border border-white/12 overflow-x-auto">
            <FlowBox title="Call Connects" subtitle="0s · Ringing connects" variant="gray" />
            <FlowArrow />
            <FlowBox title="Skip Greetings" subtitle="0s–5s · Ignore intro" variant="gray" />
            <FlowArrow />
            <FlowBox title="10s Recording" subtitle="5s–15s · Mono 16kHz" variant="teal" />
            <FlowArrow />
            <div className="flex flex-col gap-2">
              <div className="p-2.5 rounded-lg bg-teal-tint border border-teal/40 text-xs font-bold text-teal text-center">
                Nes2Net-X Voice Biometrics (70%)
              </div>
              <div className="p-2.5 rounded-lg bg-[#0E0E14] border border-white/12 text-xs font-bold text-white text-center">
                faster-whisper Transcript (30%)
              </div>
            </div>
            <FlowArrow />
            <DecisionDiamond label="AI Voice?" />
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-red-text font-mono uppercase">YES →</span>
                <FlowBox title="AI Detected" subtitle="Risk ≥ 60 & Voice ≥ 50" variant="red" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-green-text font-mono uppercase">NO →</span>
                <FlowBox title="Real Voice" subtitle="Risk < 40" variant="green" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7: FAMILY CIRCLE + LIVE TRANSCRIPT INSPECTION             */}
      {/* ================================================================= */}
      <section className="section-padding bg-[#050507] border-t border-white/[0.06]">
        <div className="container-vaanix space-y-12">
          <div className="max-w-3xl space-y-3 text-left">
            <Pill>FAMILY PROTECTION</Pill>
            <h2 className="h2-title text-white">Family Circle &amp; Live Transcript Inspection</h2>
            <p className="body-large text-gray">
              Register your children, spouse, and parents. When a caller claims to be your son,
              Truly cross-references your family circle and verifies the claim in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 rounded-2xl border border-white/12 bg-[#08080C] p-6">
              <h3 className="h3-subtitle text-white mb-2 text-left">Protected Family Circle</h3>
              <p className="text-sm text-gray text-left mb-4">
                Each member joins via a simple Telegram invite link (<code className="text-xs font-mono text-teal">t.me/Prevent_Scambot</code>).
              </p>
              <FamilyDiagram />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <TranscriptPanel
                language="hi"
                claimLabel="Rahul (Son)"
                scamWords={["accident", "paise", "jaldi", "upi", "police"]}
                segments={[
                  { start: 5.1, end: 7.6, text: "Mummy, mera car accident ho gaya hai." },
                  { start: 8.0, end: 11.2, text: "Police khadi hai, jaldi se 25,000 paise upi bhejo." },
                  { start: 11.8, end: 14.6, text: "Papa ko mat batana abhi, emergency hai." },
                ]}
              />

              <div className="p-4 rounded-xl bg-[#08080C] border border-white/12 text-left space-y-1">
                <span className="text-xs font-bold text-teal uppercase tracking-wider">
                  How Claim Extraction Works
                </span>
                <p className="text-xs sm:text-sm text-gray leading-relaxed">
                  Natural language extraction detects family terminology (&ldquo;Mummy&rdquo; → caller claims to be child; &ldquo;Beta&rdquo; → claims to be parent)
                  and fuzzy matches names against your registered group members with Levenshtein distance ≤ 1.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 8: SCAM RADAR, ACTION & DEVELOPER API                     */}
      {/* ================================================================= */}
      <section className="section-padding bg-black border-t border-white/[0.06]">
        <div className="container-vaanix space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col justify-between p-8 rounded-2xl bg-[#08080C] border border-white/12 text-left space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h3-subtitle text-white">Scam Radar Community Lookup</h3>
                  <Badge variant="teal">Fast (&lt; 300ms)</Badge>
                </div>
                <p className="text-sm sm:text-base text-gray leading-relaxed">
                  While the phone is ringing, the caller&apos;s number is queried against the Scam Radar index.
                  If 3 or more users flagged the number in 24 hours, a warning pops up before pickup.
                </p>

                <div className="p-4 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-white">+91 98765 43210</span>
                    <span className="text-red-text font-bold">POTENTIAL SCAM (4 reports)</span>
                  </div>
                  <p className="text-xs text-gray">
                    Most reported category: <strong className="text-white">Fake Police / Arrest Impersonation</strong>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <Button asChild variant="outline">
                  <Link href="/radar">Explore Scam Radar →</Link>
                </Button>
                <p className="text-xs text-faint mt-2.5 italic">
                  Numbers can be spoofed. Truly warns, it never blocks. Reporter identities are never exposed.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-8 rounded-2xl bg-[#08080C] border border-white/12 text-left space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h3-subtitle text-white">Payment Guard Intercept</h3>
                  <Badge variant="default">Coming in Android App</Badge>
                </div>
                <p className="text-sm sm:text-base text-gray leading-relaxed">
                  For 30 minutes following an AI-flagged call, opening any UPI or banking app
                  (Google Pay, PhonePe, Paytm, BHIM, YONO) initiates a mandatory 60-second cooldown screen.
                </p>

                <div className="p-4 rounded-xl bg-red-tint border border-red/35 space-y-2">
                  <div className="flex items-center gap-2 text-red-text font-semibold text-sm">
                    <Clock className="size-4" />
                    <span>60-Second UPI Cooldown Active</span>
                  </div>
                  <p className="text-xs text-red-text/90">
                    &ldquo;You just finished an AI voice-flagged call. Pause and verify with your family member on a trusted number before sending funds.&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-medium text-gray">
                  <Lock className="size-4 text-teal" />
                  <span>Android accessibility &amp; usage stats guard (SDK planned)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="h3-subtitle text-white text-left">Official Escalation Channels</h3>
              <ActionRow
                icon={ShieldAlert}
                label="Report Cyber Crime"
                explanation="Pre-fills official complaint email with cryptographic audio SHA-256 hash"
                buttonVariant="danger"
              />
              <ActionRow
                icon={Landmark}
                label="Report to Bank"
                explanation="Drafts emergency transaction freeze notice to your registered bank fraud desk"
                buttonVariant="navy"
              />
              <ActionRow
                icon={PhoneCall}
                label="Helpline 1930"
                explanation="One-tap dialer for the National Cyber Crime Helpline (stops financial flight)"
                buttonVariant="default"
              />
              <ActionRow
                icon={CheckCircle2}
                label="This is Genuine"
                explanation="Provides user feedback to refine scoring and exclude numbers from radar"
                buttonVariant="secondary"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between text-left">
                <h3 className="h3-subtitle text-white">Developer REST API</h3>
                <Link href="/developers" className="text-xs font-semibold text-teal hover:underline flex items-center gap-1">
                  Read API Docs <ExternalLink className="size-3" />
                </Link>
              </div>

              <div className="space-y-3">
                <ApiRow
                  method="POST"
                  path="/api/v1/analyze"
                  description="Submit 10s audio WAV; returns biometrics, transcript, and risk score"
                />
                <ApiRow
                  method="POST"
                  path="/api/v1/complaint"
                  description="Generates structured JSON complaint package with signed evidence link"
                />
                <ApiRow
                  method="GET"
                  path="/api/v1/radar/lookup"
                  description="Sub-300ms number reputation query for telecom and caller-ID apps"
                />
                <ApiRow
                  method="SDK"
                  path="satyavoice-sdk"
                  description="Embeddable Android module for banking and UPI applications (Planned)"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <AudienceCard
              icon={Users}
              title="Senior Citizens & Families"
              description="Shields parents and grandparents from extortion calls faking their children's voices in mock accidents or digital arrest scams."
            />
            <AudienceCard
              icon={Landmark}
              title="Banks & UPI Applications"
              description="Integrate acoustic scoring and automated transaction cooldowns before victims authorize irrevocable instant payments."
            />
            <AudienceCard
              icon={Cpu}
              title="Telecoms & Law Enforcement"
              description="Generates immutable SHA-256 evidence digests and structured complaint formats for state cyber cells and 1930 operators."
            />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 9: CLOSING INTERCEPTION CTA (SWAPPED FROM TOP HERO)       */}
      {/* ================================================================= */}
      <section className="relative flex items-center justify-center overflow-hidden bg-black py-28 sm:py-36 border-t border-white/[0.08]">
        <Image
          src="/images/hero-phone-night.jpg"
          alt="Hand holding a smartphone during an incoming unknown call at night"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-50"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[280px] w-[540px] rounded-full bg-[#A3E635]/12 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 container-vaanix flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            Catch AI <span className="font-editorial text-teal text-[1.12em]">voice-clone</span> scams
            <br className="hidden sm:inline" />
            {" "}before the money moves.
          </h2>

          <p className="body-large text-white/75 max-w-2xl leading-relaxed">
            Generative AI can clone a loved one&apos;s voice from 3 seconds of audio.
            Start a 10-second verification check or explore how our dual-engine pipeline works.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="bg-[#A3E635] text-black hover:bg-[#BEF264] font-bold">
              <Link href="/try">
                Try a 10s Voice Check
                <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/how-it-works">How it works</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
