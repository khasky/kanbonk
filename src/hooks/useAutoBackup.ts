import { type RefObject, useEffect, useEffectEvent, useRef, useState } from "react";
import {
  autoBackupIntervalMs,
  autoSnapshot,
  backupDue,
  lastAutoBackupOrSkip,
  loadAutoBackupSettings,
  skipAutoBackup,
  writeAutoBackup,
  skipUnchangedAutoBackup,
  unchangedSinceAutoBackup,
} from "../backup/autoBackup";
import type { AppState } from "../model";
import { defaultBackupMayAsk } from "../lib/platform";
import { listSnapshots, type SnapshotMeta } from "../lib/storage";
import { t } from "../i18n";

/**
 * Automatic backups: local snapshots every 10 minutes (and when the page is hidden) plus full ZIP backups on the
 * schedule from Settings. Where writing one could open the browser's save dialog, a due backup waits for the user:
 * `backupAsk` is then true until they call `saveDueBackup` or `skipDueBackup`.
 * Also returns the snapshot list shown in the Backup dialog.
 */
export function useAutoBackup({
  ready,
  stateRef,
  onError,
  onNotice,
}: {
  ready: boolean;
  stateRef: RefObject<AppState>;
  onError: (message: string) => void;
  onNotice: (message: string) => void;
}) {
  const [snapshots, setSnapshots] = useState<SnapshotMeta[]>([]);
  const [backupAsk, setBackupAsk] = useState(false);
  const running = useRef(false);
  const lastError = useRef("");
  const reportError = useEffectEvent(onError);

  useEffect(() => {
    if (!ready) return;
    const run = () => {
      void autoSnapshot(stateRef.current)
        .then((meta) => {
          if (meta) setSnapshots((current) => [meta, ...current]);
        })
        .catch((cause) => reportError(t("hooks.autoBackupNotCreated", { error: String(cause) })));
      if (running.current) return;
      running.current = true;
      void (async () => {
        const settings = await loadAutoBackupSettings();
        if (!backupDue(settings, await lastAutoBackupOrSkip())) return;
        // Nothing changed since the last backup: writing it again would only add a copy, and in a browser a prompt.
        if (await unchangedSinceAutoBackup(stateRef.current)) {
          await skipUnchangedAutoBackup();
          return;
        }
        if (settings.target === "default" && defaultBackupMayAsk) {
          setBackupAsk(true);
          return;
        }
        await writeAutoBackup(stateRef.current, settings);
        lastError.current = "";
      })()
        .catch((cause) => {
          // A failing backup is reported once per distinct reason, not every 10 minutes.
          const message = String(cause instanceof Error ? cause.message : cause);
          if (message !== lastError.current) reportError(t("hooks.autoBackupFailed", { error: message }));
          lastError.current = message;
        })
        .finally(() => {
          running.current = false;
        });
    };
    const first = window.setTimeout(run, 30_000);
    const interval = window.setInterval(run, autoBackupIntervalMs);
    const hidden = () => {
      if (document.visibilityState === "hidden") void autoSnapshot(stateRef.current);
    };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [ready, stateRef]);

  async function refreshSnapshots() {
    setSnapshots((await listSnapshots()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }

  async function saveDueBackup() {
    setBackupAsk(false);
    try {
      onNotice(
        t("hooks.backupSaved", {
          report: await writeAutoBackup(stateRef.current, await loadAutoBackupSettings(), true),
        }),
      );
    } catch (cause) {
      onError(t("hooks.backupFailed", { error: String(cause instanceof Error ? cause.message : cause) }));
    }
  }

  async function skipDueBackup() {
    setBackupAsk(false);
    try {
      await skipAutoBackup();
    } catch (cause) {
      onError(t("hooks.backupPostponeFailed", { error: String(cause) }));
    }
  }

  return { snapshots, refreshSnapshots, backupAsk, saveDueBackup, skipDueBackup };
}
