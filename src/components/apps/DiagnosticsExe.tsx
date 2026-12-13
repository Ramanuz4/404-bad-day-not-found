"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, RotateCcw } from "lucide-react";
import { RetroButton } from "@/components/ui/RetroButton";
import { RetroProgress } from "@/components/ui/RetroProgress";
import { diagnosticReports, type DiagnosticReport } from "@/data/diagnostics";

export function DiagnosticsExe() {
  const [reportIndex, setReportIndex] = useState(0);
  const [progress, setProgress] = useState(100);
  const [scanning, setScanning] = useState(false);
  const report: DiagnosticReport = diagnosticReports[reportIndex];
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const startScan = () => {
    if (scanning) return;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);

    setScanning(true);
    setProgress(0);
    timerRef.current = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + 5);
        if (next === 100) {
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          timerRef.current = null;
          setScanning(false);
          setReportIndex((index) => {
            let nextIndex = index;
            while (nextIndex === index) {
              nextIndex = Math.floor(Math.random() * diagnosticReports.length);
            }
            return nextIndex;
          });
        }
        return next;
      });
    }, 65);
  };

  return (
    <div className="diagnostics-app">
      <div className="diagnostics-header">
        <div className="diagnostics-icon" aria-hidden="true">
          <Activity size={28} />
        </div>
        <div>
          <p className="diagnostics-eyebrow">Happiness Diagnostic Utility</p>
          <h2>{scanning ? "Scanning..." : report.title}</h2>
        </div>
      </div>

      {scanning ? (
        <div className="diagnostics-scanning">
          <RetroProgress value={progress} label="System happiness" />
        </div>
      ) : (
        <div className="diagnostics-report" aria-live="polite">
          <dl className="diagnostics-stats">
            <div>
              <dt>Brain usage</dt>
              <dd>{report.brainUsage}%</dd>
            </div>
            <div>
              <dt>Unnecessary thoughts</dt>
              <dd>{report.unnecessaryThoughts}</dd>
            </div>
            <div>
              <dt>Potato count</dt>
              <dd>{report.potatoCount}</dd>
            </div>
          </dl>

          <div className="diagnostics-warning">
            <strong>WARNING</strong>
            <span>{report.warning}</span>
          </div>

          <div className="diagnostics-recommendation">
            <strong>Recommendation:</strong>
            <span>{report.recommendation}</span>
          </div>
        </div>
      )}

      <div className="diagnostics-actions">
        <RetroButton type="button" onClick={startScan} disabled={scanning}>
          <span className="flex items-center gap-2">
            <RotateCcw size={14} aria-hidden="true" />
            {scanning ? "Scanning..." : "Run scan"}
          </span>
        </RetroButton>
      </div>
    </div>
  );
}
