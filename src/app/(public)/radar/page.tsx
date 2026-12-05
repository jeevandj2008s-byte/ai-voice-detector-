"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Search, ShieldAlert, ShieldCheck, Info, PhoneCall } from "lucide-react";
import { Pill } from "@/components/marketing/pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RadarLookupResult {
  number: string;
  level: "none" | "caution" | "potential_scam";
  reporters24h: number;
  reporters7d: number;
  commonScamType: string | null;
}

function RadarInner({ queryNumber }: { queryNumber: string | null }) {
  const initialNumber = queryNumber?.trim() || "+91 98765 43210";

  const [phoneNumber, setPhoneNumber] = useState(initialNumber);
  const [isSearching, setIsSearching] = useState(Boolean(queryNumber?.trim()));
  const [searched, setSearched] = useState(false);
  const [lookupResult, setLookupResult] = useState<RadarLookupResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runLookup = useCallback(async (targetNumber: string) => {
    const cleaned = targetNumber.trim();
    if (!cleaned) return;

    setIsSearching(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/radar/lookup?number=${encodeURIComponent(cleaned)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || `Lookup failed (${res.status})`);
      }

      setLookupResult(data.radar);
      setSearched(true);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Lookup failed. Please check the number format.");
      setSearched(true);
      setLookupResult(null);
    } finally {
      setIsSearching(false);
    }
  }, []);

  useEffect(() => {
    const target = queryNumber?.trim();
    if (!target) return;

    let active = true;
    fetch(`/api/radar/lookup?number=${encodeURIComponent(target)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error?.message || `Lookup failed (${res.status})`);
        }
        return data;
      })
      .then((data) => {
        if (!active) return;
        setLookupResult(data.radar);
        setSearched(true);
        setErrorMessage(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setErrorMessage(err instanceof Error ? err.message : "Lookup failed. Please check the number format.");
        setSearched(true);
        setLookupResult(null);
      })
      .finally(() => {
        if (active) setIsSearching(false);
      });

    return () => {
      active = false;
    };
  }, [queryNumber]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    await runLookup(phoneNumber);
  };

  return (
    <div className="flex flex-col w-full text-left py-14 sm:py-24 bg-black text-white">
      <div className="container-vaanix max-w-4xl space-y-10">
        {/* Header */}
        <div className="space-y-4">
          <Pill>COMMUNITY THREAT REPUTATION</Pill>
          <h1 className="h1-hero text-white">
            Scam Radar <span className="font-editorial text-[1.08em]">Number Lookup</span>
          </h1>
          <p className="body-large text-gray leading-relaxed max-w-2xl">
            Query the crowd-verified reputation of incoming phone numbers.
            When 3 or more distinct users report synthetic voice impersonation from a number in 24 hours,
            Truly flags it as a high-risk scam call.
          </p>
        </div>

        {/* Search Box */}
        <Card className="p-6 sm:p-8 border border-white/12 bg-[#08080C]">
          <form onSubmit={handleLookup} className="space-y-4">
            <label htmlFor="radar-phone-input" className="block text-sm font-semibold text-white">
              Enter Indian Caller Number (E.164 Format)
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <PhoneCall className="absolute left-3.5 top-3.5 size-4 text-gray" />
                <Input
                  id="radar-phone-input"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="pl-11 font-mono text-base font-semibold"
                />
              </div>
              <Button type="submit" size="lg" disabled={isSearching} className="font-semibold shrink-0">
                <Search className="size-4 mr-1.5" />
                {isSearching ? "Checking Radar..." : "Check Number"}
              </Button>
            </div>
            <p className="text-xs text-gray">
              Try searching <code className="font-mono text-teal font-semibold">+91 98765 43210</code> (sample flagged number)
            </p>
          </form>
        </Card>

        {errorMessage && (
          <div className="p-4 rounded-xl bg-red-tint border border-red/40 text-red-text text-sm">
            {errorMessage}
          </div>
        )}

        {searched && lookupResult && (
          <div className="space-y-6 pt-4 animate-fade-in">
            <h2 className="h2-title text-white">Reputation Analysis</h2>

            {lookupResult.level === "potential_scam" ? (
              <div className="p-6 rounded-2xl bg-red-tint border border-red/50 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-red text-white flex items-center justify-center shrink-0">
                      <ShieldAlert className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-red-text leading-tight">
                        POTENTIAL SCAM DETECTED
                      </h3>
                      <span className="text-xs font-mono font-bold text-white">
                        {lookupResult.number}
                      </span>
                    </div>
                  </div>
                  <Badge variant="critical">High Threat</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-3.5 rounded-xl bg-black/60 border border-red/25 text-center">
                    <span className="text-xs text-gray font-semibold uppercase">Reports (24h)</span>
                    <div className="text-2xl font-bold tabular text-red-text">
                      {lookupResult.reporters24h}
                    </div>
                    <span className="text-[10px] text-faint">Distinct Reporters</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/60 border border-red/25 text-center">
                    <span className="text-xs text-gray font-semibold uppercase">Reports (7d)</span>
                    <div className="text-2xl font-bold tabular text-white">
                      {lookupResult.reporters7d}
                    </div>
                    <span className="text-[10px] text-faint">Cumulative Flags</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/60 border border-red/25 text-center">
                    <span className="text-xs text-gray font-semibold uppercase">Primary Pattern</span>
                    <div className="text-xs font-bold text-white mt-1 leading-snug">
                      {lookupResult.commonScamType || "AI Voice Clone"}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-red-text font-medium pt-1">
                  Community guidance: Do not pick up or authorize any transactions if this number calls.
                </p>
              </div>
            ) : lookupResult.level === "caution" ? (
              <div className="p-6 rounded-2xl bg-red-tint border border-red/45 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-red text-white flex items-center justify-center font-bold shrink-0">
                      !
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-red-text leading-tight">
                        CAUTION ADVISED
                      </h3>
                      <span className="text-xs font-mono font-bold text-white">
                        {lookupResult.number}
                      </span>
                    </div>
                  </div>
                  <Badge variant="warning">Caution</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-3.5 rounded-xl bg-black/60 border border-red/25 text-center">
                    <span className="text-xs text-gray font-semibold uppercase">Reports (24h)</span>
                    <div className="text-2xl font-bold tabular text-white">
                      {lookupResult.reporters24h}
                    </div>
                    <span className="text-[10px] text-faint">Distinct Reporters</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/60 border border-red/25 text-center">
                    <span className="text-xs text-gray font-semibold uppercase">Reports (7d)</span>
                    <div className="text-2xl font-bold tabular text-white">
                      {lookupResult.reporters7d}
                    </div>
                    <span className="text-[10px] text-faint">Cumulative Flags</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/60 border border-red/25 text-center">
                    <span className="text-xs text-gray font-semibold uppercase">Primary Pattern</span>
                    <div className="text-xs font-bold text-white mt-1 leading-snug">
                      {lookupResult.commonScamType || "Suspicious Activity"}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-red-text font-medium pt-1">
                  Community guidance: This number has recent reports. Verify caller identity before sharing information.
                </p>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-green-tint border border-green/45 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-green text-black flex items-center justify-center shrink-0">
                      <ShieldCheck className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-green-text leading-tight">
                        No Community Reports Found
                      </h3>
                      <span className="text-xs font-mono font-bold text-white">
                        {lookupResult.number}
                      </span>
                    </div>
                  </div>
                  <Badge variant="positive">Clean Record</Badge>
                </div>

                <p className="text-xs sm:text-sm text-green-text/90 leading-relaxed">
                  This number has not been flagged for AI voice clone scams by any Truly users within the past 7 days.
                </p>
              </div>
            )}

            <div className="p-5 rounded-2xl bg-[#08080C] border border-white/12 text-xs text-gray space-y-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Info className="size-4 text-teal shrink-0" />
                <span>Radar Privacy Principles</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-gray">
                <li>
                  <strong className="text-white">Caller ID Spoofing Warning:</strong> Scammers frequently forge caller IDs.
                  A clean radar record does not guarantee safety; a flagged record warns you to remain cautious.
                </li>
                <li>
                  <strong className="text-white">Strict Anonymity:</strong> Reporter identities, locations, and personal numbers
                  are cryptographically decoupled. Only aggregate count thresholds are public.
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RadarContent() {
  const searchParams = useSearchParams();
  const queryNumber = searchParams?.get("number") ?? null;
  return <RadarInner key={queryNumber ?? "__default__"} queryNumber={queryNumber} />;
}

export default function RadarPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col w-full py-20 bg-black text-white">
          <div className="container-vaanix max-w-4xl text-sm text-gray">Loading Scam Radar...</div>
        </div>
      }
    >
      <RadarContent />
    </Suspense>
  );
}
