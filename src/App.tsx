/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Download, Share, Undo2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ChallengeSheet } from './components/ChallengeSheet';
import { ChallengesView } from './components/ChallengesView';
import { DuotoneNavIcon } from './components/DuotoneIcons';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomeView } from './components/HomeView';
import { IOSInstallModal, NoteModal, StatsModal } from './components/InfoModals';
import { BreathPacerModal } from './components/MotionWidgets';
import { SettingsView } from './components/SettingsView';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWAInstall';
import { useWellnessStore } from './hooks/useWellnessStore';
import type { ActiveTab, ChallengeItem } from './types/wellness';
import { getCopy } from './utils/i18n';

const IOS_BANNER_DISMISSED_KEY = 'nafas_ios_banner_dismissed';
const TAB_ORDER: ActiveTab[] = ['home', 'challenges', 'settings'];

function WellnessAppShell() {
  const {
    preferences,
    challenges,
    activeChallenges,
    packages,
    todayLog,
    logsByDate,
    todayKey,
    isLateNight,
    summary,
    streak,
    user,
    customAvatarDataUrl,
    avatarAccentHex,
    undoAvailable,
    syncing,
    authError,
    updatePreferences,
    setCustomAvatar,
    useGmailAvatar,
    removeAvatar,
    setChallengeProgress,
    completeAllChallenges,
    setChallengeNote,
    applyOverloadUpgrade,
    undoLastProgress,
    stepChallenge,
    toggleChallengeComplete,
    setTodayMood,
    toggleRestDay,
    reorderChallengeItem,
    moveChallengeItem,
    toggleChallengeEnabled,
    addCustomChallenge,
    updateChallengeItem,
    deleteChallengeItem,
    createCustomPackage,
    applyPackage,
    deleteCustomPackage,
    exportBackupJson,
    importBackupJson,
    connectGoogle,
    disconnectGoogle,
  } = useWellnessStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showBreathPacer, setShowBreathPacer] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [iosBannerDismissed, setIosBannerDismissed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(IOS_BANNER_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();
  const copy = getCopy(preferences.language);
  const isDark = preferences.theme === 'dark';

  const selectedChallenge: ChallengeItem | null =
    challenges.find((c) => c.id === selectedChallengeId) ?? null;

  const googlePhotoUrl = user?.photoURL ?? null;

  const handleInstallAction = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS || !isInstalled) {
      setShowIOSGuide(true);
    }
  };

  const dismissIosBanner = () => {
    setIosBannerDismissed(true);
    try {
      window.localStorage.setItem(IOS_BANNER_DISMISSED_KEY, '1');
    } catch {
      // ignore
    }
  };

  // Horizontal touch swipe navigation between tabs (safely skips range inputs & horizontal scrollers)
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (
      target.closest('input, textarea, select, [data-no-swipe="true"]') ||
      e.touches.length !== 1
    ) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) < 68 || Math.abs(dy) > Math.abs(dx) * 0.65) return;

    const currentIdx = TAB_ORDER.indexOf(activeTab);
    const isRtl = preferences.language === 'fa';
    const stepDir = (isRtl ? dx > 0 : dx < 0) ? 1 : -1;
    const nextIdx = currentIdx + stepDir;
    if (nextIdx >= 0 && nextIdx < TAB_ORDER.length) {
      setActiveTab(TAB_ORDER[nextIdx]);
    }
  };

  return (
    <div className="ambient-glass-bg min-h-dvh text-stone-900 dark:text-stone-100 transition-colors duration-300">
      {/* Desktop Top Navigation Bar */}
      <header className="hidden md:block sticky top-0 z-30 glass-surface border-x-0 border-t-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('home');
            }}
            className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0"
          >
            {copy.appName}
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium" aria-label="Primary">
            {(
              [
                { id: 'home', label: copy.navHome },
                { id: 'challenges', label: copy.navChallenges },
                { id: 'settings', label: copy.navSettings },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                    active
                      ? 'text-stone-900 dark:text-stone-50 font-semibold'
                      : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-stone-900 dark:bg-stone-100"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            {!isInstalled ? (
              <button
                type="button"
                onClick={() => void handleInstallAction()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900 whitespace-nowrap shrink-0 transition-transform active:scale-95"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.installBtnLabel}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowStatsModal(true)}
                className="inline-flex min-h-[40px] items-center rounded-xl bg-stone-900 px-4 py-2 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900 whitespace-nowrap shrink-0 tabular-nums"
              >
                {copy.streakDays(streak)}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container with Cross-Fade Tab Transitions & Swipe Support */}
      <main
        id="top"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mx-auto max-w-6xl px-4 sm:px-6 pt-safe pt-5 pb-28 md:pb-12"
      >
        {/* One-time dismissible iOS Safari PWA Install Banner */}
        {isIOS && !isInstalled && !iosBannerDismissed && activeTab === 'home' && (
          <div className="glass-surface mb-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
            <button
              type="button"
              onClick={() => setShowIOSGuide(true)}
              className="flex flex-1 items-center gap-2 text-start text-xs font-medium text-stone-800 dark:text-stone-100"
            >
              <Share className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.iosBannerText}</span>
            </button>
            <button
              type="button"
              onClick={dismissIosBanner}
              aria-label={copy.close}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-stone-500 hover:bg-stone-900/8 dark:text-stone-400"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {activeTab === 'home' && (
              <HomeView
                preferences={preferences}
                activeChallenges={activeChallenges}
                allChallenges={challenges}
                packages={packages}
                todayLog={todayLog}
                logsByDate={logsByDate}
                todayKey={todayKey}
                isLateNight={isLateNight}
                customAvatarDataUrl={customAvatarDataUrl}
                googlePhotoUrl={googlePhotoUrl}
                avatarAccentHex={avatarAccentHex}
                summary={summary}
                streak={streak}
                copy={copy}
                onSelectChallenge={(item) => setSelectedChallengeId(item.id)}
                onQuickStep={(id) => stepChallenge(id)}
                onSetProgress={(id, val) => setChallengeProgress(id, val)}
                onCompleteAll={completeAllChallenges}
                onAcceptOverload={(id, nextTarget) => void applyOverloadUpgrade(id, nextTarget)}
                onApplyPackage={(id) => void applyPackage(id)}
                onSetMood={setTodayMood}
                onToggleRestDay={toggleRestDay}
                onOpenChallenges={() => setActiveTab('challenges')}
                onOpenSettings={() => setActiveTab('settings')}
                onOpenStats={() => setShowStatsModal(true)}
                onOpenNote={() => setShowNoteModal(true)}
                onOpenBreathPacer={() => setShowBreathPacer(true)}
              />
            )}

            {activeTab === 'challenges' && (
              <ChallengesView
                challenges={challenges}
                packages={packages}
                activePackageId={preferences.activePackageId}
                isDark={isDark}
                lang={preferences.language}
                copy={copy}
                onToggleEnabled={(id) => void toggleChallengeEnabled(id)}
                onAddChallenge={addCustomChallenge}
                onUpdateChallenge={updateChallengeItem}
                onDeleteChallenge={(id) => void deleteChallengeItem(id)}
                onReorderChallenge={(id, dir) => void reorderChallengeItem(id, dir)}
                onMoveChallenge={(fromId, toId) => void moveChallengeItem(fromId, toId)}
                onCreatePackage={createCustomPackage}
                onApplyPackage={(id) => void applyPackage(id)}
                onDeletePackage={(id) => void deleteCustomPackage(id)}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                preferences={preferences}
                user={user}
                customAvatarDataUrl={customAvatarDataUrl}
                googlePhotoUrl={googlePhotoUrl}
                avatarAccentHex={avatarAccentHex}
                syncing={syncing}
                authError={authError}
                isInstallable={isInstallable}
                isInstalled={isInstalled}
                copy={copy}
                onUpdatePreferences={updatePreferences}
                onUploadCustomAvatar={setCustomAvatar}
                onUseGmailAvatar={useGmailAvatar}
                onRemoveAvatar={removeAvatar}
                onExportBackup={exportBackupJson}
                onImportBackup={importBackupJson}
                onBackHome={() => setActiveTab('home')}
                onOpenChallenges={() => setActiveTab('challenges')}
                onConnectGoogle={connectGoogle}
                onDisconnectGoogle={disconnectGoogle}
                onInstallApp={() => void handleInstallAction()}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Floating Rounded Glass Dock */}
      <nav
        aria-label="Mobile Navigation"
        data-testid="mobile-floating-nav"
        className="md:hidden fixed bottom-3 inset-x-4 z-40 pointer-events-none pb-safe"
      >
        <div className="pointer-events-auto mx-auto grid max-w-sm grid-cols-3 items-center gap-1 rounded-[28px] glass-surface p-1.5 shadow-[0_14px_34px_-10px_rgba(28,25,23,0.22)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.68)]">
          {(
            [
              { id: 'home', kind: 'home', label: copy.navHome },
              { id: 'challenges', kind: 'challenges', label: copy.navChallenges },
              { id: 'settings', kind: 'settings', label: copy.navSettings },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[22px] px-2 py-1.5 transition-colors ${
                  active
                    ? 'text-stone-900 dark:text-stone-50 font-semibold'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="floating-nav-pill"
                    transition={{ type: 'spring', stiffness: 430, damping: 32 }}
                    className="absolute inset-0 rounded-[22px] bg-white/85 dark:bg-white/14 shadow-[0_4px_14px_-4px_rgba(28,25,23,0.12)]"
                    aria-hidden="true"
                  />
                )}
                <motion.span
                  className="relative z-10 flex items-center justify-center"
                  animate={{ y: active ? -1.5 : 0, scale: active ? 1.08 : 1 }}
                  whileTap={{ scale: 0.86 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                >
                  <DuotoneNavIcon kind={tab.kind} active={active} size={22} />
                </motion.span>
                <span className="relative z-10 text-[11px] leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 5-second Undo Toast Bar */}
      {undoAvailable && (
        <div
          role="status"
          className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-40 glass-surface flex items-center gap-3 rounded-2xl px-4 py-2.5 shadow-lg"
        >
          <span className="text-xs font-medium text-stone-800 dark:text-stone-100">
            {copy.undoToast}
          </span>
          <button
            type="button"
            onClick={undoLastProgress}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-xl bg-stone-900 px-3 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.undoBtn}</span>
          </button>
        </div>
      )}

      {/* Offline Banner */}
      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-24 md:bottom-4 left-4 right-4 sm:right-auto z-40 rounded-2xl bg-amber-600 px-4 py-2 text-xs font-medium text-white shadow-lg"
        >
          {copy.offlineBanner}
        </div>
      )}

      {/* Interactive Modals */}
      <ChallengeSheet
        item={selectedChallenge}
        currentValue={selectedChallenge ? todayLog.progressMap[selectedChallenge.id] ?? 0 : 0}
        dailyNote={selectedChallenge ? todayLog.notesMap?.[selectedChallenge.id] ?? '' : ''}
        isDark={isDark}
        lang={preferences.language}
        copy={copy}
        onClose={() => setSelectedChallengeId(null)}
        onSetProgress={setChallengeProgress}
        onStep={stepChallenge}
        onToggleComplete={toggleChallengeComplete}
        onSetChallengeNote={setChallengeNote}
      />

      <NoteModal
        open={showNoteModal}
        displayName={preferences.displayName}
        loveNote={preferences.loveNote}
        completedCount={summary.completedCount}
        todayKey={todayKey}
        copy={copy}
        onClose={() => setShowNoteModal(false)}
      />

      <StatsModal
        open={showStatsModal}
        displayName={preferences.displayName}
        todayKey={todayKey}
        streak={streak}
        isDark={isDark}
        activeChallenges={activeChallenges}
        allChallenges={challenges}
        logsByDate={logsByDate}
        lang={preferences.language}
        copy={copy}
        onClose={() => setShowStatsModal(false)}
      />

      <BreathPacerModal
        open={showBreathPacer}
        lang={preferences.language}
        copy={copy}
        onClose={() => setShowBreathPacer(false)}
      />

      <IOSInstallModal
        open={showIOSGuide}
        copy={copy}
        onClose={() => setShowIOSGuide(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WellnessAppShell />
    </ErrorBoundary>
  );
}
