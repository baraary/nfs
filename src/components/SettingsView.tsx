import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Download,
  FileDown,
  FileUp,
  Globe,
  HardDrive,
  Home,
  ImagePlus,
  LayoutGrid,
  LogOut,
  Moon,
  Palette,
  RefreshCw,
  SlidersHorizontal,
  Sun,
  SunMedium,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { CardLayout, LanguageCode, ThemeMode, UserPreferences } from '../types/wellness';
import { PALETTE_OPTIONS } from '../utils/challengePresets';
import type { Translations } from '../utils/i18n';
import { formatNumber } from '../utils/numberFormat';
import { downloadJsonFile, downloadReminderICS } from '../utils/studioEffects';
import { AvatarBadge } from './AvatarBadge';

interface SettingsViewProps {
  preferences: UserPreferences;
  user: User | null;
  customAvatarDataUrl: string | null;
  googlePhotoUrl: string | null;
  avatarAccentHex: string | null;
  syncing: boolean;
  authError: string | null;
  isInstallable: boolean;
  isInstalled: boolean;
  copy: Translations;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => Promise<void>;
  onUploadCustomAvatar: (dataUrl: string | null) => Promise<void>;
  onUseGmailAvatar: () => Promise<void>;
  onRemoveAvatar: () => Promise<void>;
  onExportBackup: () => string;
  onImportBackup: (rawJson: string) => { valid: boolean; error?: string };
  onBackHome: () => void;
  onOpenChallenges: () => void;
  onConnectGoogle: () => Promise<void>;
  onDisconnectGoogle: () => Promise<void>;
  onInstallApp: () => void;
}

function resizeAvatarToDataUrl(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(null);
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      } else {
        resolve(null);
      }
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  preferences,
  user,
  customAvatarDataUrl,
  googlePhotoUrl,
  avatarAccentHex,
  syncing,
  authError,
  isInstallable,
  isInstalled,
  copy,
  onUpdatePreferences,
  onUploadCustomAvatar,
  onUseGmailAvatar,
  onRemoveAvatar,
  onExportBackup,
  onImportBackup,
  onBackHome,
  onOpenChallenges,
  onConnectGoogle,
  onDisconnectGoogle,
  onInstallApp,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [nameDraft, setNameDraft] = useState(preferences.displayName);
  const [subtitleDraft, setSubtitleDraft] = useState(preferences.subtitle);
  const [noteDraft, setNoteDraft] = useState(preferences.loveNote);
  const [savedToast, setSavedToast] = useState(false);
  const [backupFeedback, setBackupFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setNameDraft(preferences.displayName);
    setSubtitleDraft(preferences.subtitle);
    setNoteDraft(preferences.loveNote);
  }, [preferences.displayName, preferences.subtitle, preferences.loveNote]);

  const lang: LanguageCode = preferences.language;
  const isRtl = lang === 'fa';
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  const avatarStatusLabel =
    preferences.avatarMode === 'custom' && customAvatarDataUrl
      ? copy.avatarUploadedCustom
      : preferences.avatarMode === 'google' && googlePhotoUrl
      ? copy.avatarSyncedGmail
      : copy.avatarNone;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdatePreferences({
      displayName: nameDraft,
      subtitle: subtitleDraft,
      loveNote: noteDraft,
    });
    setSavedToast(true);
    setEditingProfile(false);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const dataUrl = await resizeAvatarToDataUrl(file);
    if (dataUrl) {
      await onUploadCustomAvatar(dataUrl);
    }
  };

  const handleBackupImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = onImportBackup(text);
      setBackupFeedback({
        ok: res.valid,
        msg: res.valid ? copy.backupImportedToast : copy.backupErrorToast,
      });
    } catch {
      setBackupFeedback({ ok: false, msg: copy.backupErrorToast });
    }
    window.setTimeout(() => setBackupFeedback(null), 3200);
  };

  const handleGmailAvatarAction = async () => {
    if (googlePhotoUrl) {
      await onUseGmailAvatar();
    } else {
      await onConnectGoogle();
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between px-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50">
          {copy.settingsTitle}
        </h1>
        {user ? (
          <button
            type="button"
            onClick={onDisconnectGoogle}
            aria-label={copy.signOutGoogle}
            className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-700 dark:text-stone-200 hover:scale-105 transition-transform"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackHome}
            aria-label={copy.navHome}
            className="glass-tile flex h-11 w-11 items-center justify-center rounded-full text-stone-700 dark:text-stone-200 hover:scale-105 transition-transform"
          >
            <Home className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Profile Header + Avatar Management + Surprise Notes Editor */}
        <section className="space-y-4 lg:col-span-5">
          <div className="glass-surface rounded-3xl p-5 space-y-4">
            <div className="flex items-center gap-4">
              <AvatarBadge
                displayName={preferences.displayName}
                avatarMode={preferences.avatarMode}
                customAvatarDataUrl={customAvatarDataUrl}
                googlePhotoUrl={googlePhotoUrl}
                ringColorHex={avatarAccentHex}
                sizeClass="h-16 w-16"
              />

              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold text-stone-900 dark:text-stone-50 truncate">
                  {preferences.displayName}
                </p>
                <p className="text-sm text-stone-500 dark:text-stone-400 truncate">
                  {preferences.subtitle || (user?.email ?? copy.cloudLocalOnly)}
                </p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  {avatarStatusLabel}
                </p>
              </div>

              {savedToast && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  {copy.savedBadge}
                </span>
              )}
            </div>

            <div className="space-y-2 pt-2 border-t border-stone-900/8 dark:border-white/10">
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300">
                {copy.avatarSectionLabel}
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleFileChange(e)}
                className="hidden"
                aria-label={copy.uploadAvatarBtn}
              />

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="glass-tile inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-stone-800 dark:text-stone-100 hover:bg-white/80 dark:hover:bg-white/15 transition-colors"
                >
                  <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.uploadAvatarBtn}</span>
                </button>

                <button
                  type="button"
                  disabled={syncing}
                  onClick={() => void handleGmailAvatarAction()}
                  className="glass-tile inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-stone-800 dark:text-stone-100 hover:bg-white/80 dark:hover:bg-white/15 transition-colors"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.syncGmailAvatarBtn}</span>
                </button>

                {preferences.avatarMode !== 'none' && (
                  <button
                    type="button"
                    onClick={() => void onRemoveAvatar()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-rose-500/10 px-3 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-500/18 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.removeAvatarBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {editingProfile && (
              <form
                onSubmit={handleSaveProfile}
                className="space-y-3 pt-3 border-t border-stone-900/8 dark:border-white/10"
              >
                <div>
                  <label
                    htmlFor="pref-name"
                    className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1"
                  >
                    {copy.displayNameLabel}
                  </label>
                  <input
                    id="pref-name"
                    type="text"
                    maxLength={60}
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    className="w-full min-h-[42px] rounded-2xl border border-stone-900/12 dark:border-white/15 bg-white/75 dark:bg-white/8 px-3.5 text-sm text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pref-sub"
                    className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1"
                  >
                    {copy.subtitleLabel}
                  </label>
                  <input
                    id="pref-sub"
                    type="text"
                    maxLength={80}
                    value={subtitleDraft}
                    onChange={(e) => setSubtitleDraft(e.target.value)}
                    className="w-full min-h-[42px] rounded-2xl border border-stone-900/12 dark:border-white/15 bg-white/75 dark:bg-white/8 px-3.5 text-sm text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pref-note"
                    className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1"
                  >
                    {copy.loveNoteFieldLabel}
                  </label>
                  <textarea
                    id="pref-note"
                    rows={4}
                    maxLength={800}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    className="w-full rounded-2xl border border-stone-900/12 dark:border-white/15 bg-white/75 dark:bg-white/8 p-3 text-sm text-stone-900 dark:text-stone-100"
                  />
                  <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                    {copy.loveNoteHint}
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingProfile(false)}
                    className="glass-tile min-h-[40px] rounded-xl px-4 text-xs font-medium text-stone-700 dark:text-stone-200"
                  >
                    {copy.cancel}
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-xl bg-stone-900 px-4 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900"
                  >
                    {copy.saveProfile}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* Frosted Settings Rows */}
        <section className="space-y-2.5 lg:col-span-7">
          <button
            type="button"
            onClick={() => setEditingProfile((v) => !v)}
            className="glass-tile flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-start transition-transform active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <UserIcon
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                {copy.profileSection}
              </span>
            </div>
            <ChevronIcon className="h-5 w-5 text-stone-400" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenChallenges}
            className="glass-tile flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-start transition-transform active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <SlidersHorizontal
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                {copy.manageChallengesRow}
              </span>
            </div>
            <ChevronIcon className="h-5 w-5 text-stone-400" aria-hidden="true" />
          </button>

          {/* Daily Reminder + iPhone Calendar .ics export */}
          <div className="glass-tile rounded-2xl px-4 py-3 space-y-2.5">
            <div className="flex min-h-[36px] items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <Bell
                  className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                    {copy.reminderLabel}
                  </span>
                  {preferences.reminderEnabled && (
                    <div className="mt-1 flex items-center gap-2">
                      <label
                        htmlFor="reminder-time"
                        className="text-xs text-stone-500 dark:text-stone-400"
                      >
                        {copy.reminderTimeLabel}:
                      </label>
                      <div className="relative inline-flex min-h-[28px] items-center gap-1.5 rounded-lg bg-stone-900/6 dark:bg-white/10 px-2.5 py-0.5 text-xs font-medium text-stone-800 dark:text-stone-100 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-stone-500 dark:text-stone-300" aria-hidden="true" />
                        <span data-testid="reminder-time-display">
                          {formatNumber(preferences.reminderTime, lang)}
                        </span>
                        <input
                          id="reminder-time"
                          type="time"
                          value={preferences.reminderTime}
                          onChange={(e) => void onUpdatePreferences({ reminderTime: e.target.value })}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={preferences.reminderEnabled}
                aria-label={copy.reminderLabel}
                onClick={() =>
                  void onUpdatePreferences({ reminderEnabled: !preferences.reminderEnabled })
                }
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                  preferences.reminderEnabled ? 'bg-emerald-500' : 'bg-stone-300 dark:bg-stone-700'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    preferences.reminderEnabled
                      ? isRtl
                        ? '-translate-x-5'
                        : 'translate-x-5'
                      : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {preferences.reminderEnabled && (
              <button
                type="button"
                onClick={() => downloadReminderICS(preferences.reminderTime, lang)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl bg-stone-900/6 dark:bg-white/10 px-3 text-xs font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-900/12 dark:hover:bg-white/15 transition-colors"
              >
                <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.exportIcsBtn}</span>
              </button>
            )}
          </div>

          {/* Glass Theme Switcher */}
          <div className="glass-tile flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5">
              {preferences.theme === 'dark' ? (
                <Moon className="h-5 w-5 text-stone-200 shrink-0" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5 text-stone-700 shrink-0" aria-hidden="true" />
              )}
              <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                {copy.themeLabel}
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-stone-900/6 dark:bg-white/8 p-1">
              {(['light', 'dark'] as ThemeMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => void onUpdatePreferences({ theme: mode })}
                  aria-pressed={preferences.theme === mode}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                    preferences.theme === mode
                      ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {mode === 'light' ? copy.themeLight : copy.themeDark}
                </button>
              ))}
            </div>
          </div>

          {/* High-Legibility Outdoor Sun Mode */}
          <div className="glass-tile flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <SunMedium
                className="h-5 w-5 text-amber-600 dark:text-amber-300 shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                  {copy.outdoorModeLabel}
                </span>
                <span className="block text-xs text-stone-500 dark:text-stone-400 truncate">
                  {copy.outdoorModeHint}
                </span>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={preferences.outdoorMode}
              aria-label={copy.outdoorModeLabel}
              data-testid="outdoor-mode-switch"
              onClick={() =>
                void onUpdatePreferences({ outdoorMode: !preferences.outdoorMode })
              }
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                preferences.outdoorMode ? 'bg-amber-500' : 'bg-stone-300 dark:bg-stone-700'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  preferences.outdoorMode
                    ? isRtl
                      ? '-translate-x-5'
                      : 'translate-x-5'
                    : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Home Card Layout Switcher */}
          <div className="glass-tile flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5">
              <LayoutGrid
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                {copy.cardLayoutLabel}
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-stone-900/6 dark:bg-white/8 p-1">
              {(['grid', 'compact'] as CardLayout[]).map((layout) => (
                <button
                  key={layout}
                  type="button"
                  onClick={() => void onUpdatePreferences({ cardLayout: layout })}
                  aria-pressed={preferences.cardLayout === layout}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                    preferences.cardLayout === layout
                      ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {layout === 'grid' ? copy.cardLayoutGrid : copy.cardLayoutCompact}
                </button>
              ))}
            </div>
          </div>

          {/* 5 Studio Mood Palettes */}
          <div className="glass-tile flex flex-wrap min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5">
              <Palette
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                {copy.paletteLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PALETTE_OPTIONS.map((pal) => {
                const active = preferences.palette === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => void onUpdatePreferences({ palette: pal.id })}
                    aria-pressed={active}
                    className={`flex min-h-[34px] items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition-all whitespace-nowrap ${
                      active
                        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                        : 'bg-stone-900/6 text-stone-700 dark:bg-white/8 dark:text-stone-300'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/80"
                      style={{ backgroundImage: pal.previewGradient }}
                      aria-hidden="true"
                    />
                    <span>{lang === 'en' ? pal.labelEn : pal.labelFa}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language Switcher */}
          <div className="glass-tile flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5">
              <Globe
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                {copy.languageLabel}
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-stone-900/6 dark:bg-white/8 p-1">
              <button
                type="button"
                onClick={() => void onUpdatePreferences({ language: 'fa' })}
                aria-pressed={preferences.language === 'fa'}
                className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                  preferences.language === 'fa'
                    ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                    : 'text-stone-600 dark:text-stone-300'
                }`}
              >
                فارسی
              </button>
              <button
                type="button"
                onClick={() => void onUpdatePreferences({ language: 'en' })}
                aria-pressed={preferences.language === 'en'}
                className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                  preferences.language === 'en'
                    ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                    : 'text-stone-600 dark:text-stone-300'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Offline JSON Backup Export & Restore */}
          <div className="glass-tile flex flex-wrap min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5">
              <HardDrive
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="block text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                  {copy.backupSectionLabel}
                </span>
                {backupFeedback && (
                  <span
                    className={`block text-xs font-medium ${
                      backupFeedback.ok
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {backupFeedback.msg}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                ref={backupFileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={(e) => void handleBackupImport(e)}
                className="hidden"
                aria-label={copy.importBackupBtn}
              />
              <button
                type="button"
                onClick={() =>
                  downloadJsonFile('nafas-wellness-backup.json', onExportBackup())
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-stone-900/8 dark:bg-white/10 px-3 text-xs font-medium text-stone-800 dark:text-stone-100 whitespace-nowrap"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.exportBackupBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => backupFileInputRef.current?.click()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-stone-900/8 dark:bg-white/10 px-3 text-xs font-medium text-stone-800 dark:text-stone-100 whitespace-nowrap"
              >
                <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.importBackupBtn}</span>
              </button>
            </div>
          </div>

          {/* Cloud Sync (Firebase Google Auth) */}
          <div className="glass-tile flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <Cloud
                className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                  {copy.cloudSyncRow}
                </span>
                <span className="block text-xs text-stone-500 dark:text-stone-400 truncate">
                  {user
                    ? `${copy.cloudConnected}${user.email ? ` · ${user.email}` : ''}`
                    : copy.cloudLocalOnly}
                </span>
                {authError && (
                  <span className="block text-xs text-rose-600 dark:text-rose-400">
                    {authError}
                  </span>
                )}
              </div>
            </div>

            {user ? (
              <button
                type="button"
                disabled={syncing}
                onClick={onDisconnectGoogle}
                className="min-h-[38px] rounded-xl bg-stone-900/8 dark:bg-white/10 px-3.5 text-xs font-medium text-stone-800 dark:text-stone-100 whitespace-nowrap"
              >
                {copy.signOutGoogle}
              </button>
            ) : (
              <button
                type="button"
                disabled={syncing}
                onClick={onConnectGoogle}
                className="min-h-[38px] rounded-xl bg-stone-900 px-3.5 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900 whitespace-nowrap"
              >
                {copy.signInGoogle}
              </button>
            )}
          </div>

          {/* Install Web App on iPhone Home Screen */}
          {!isInstalled && (
            <button
              type="button"
              onClick={onInstallApp}
              className="glass-tile flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-start transition-transform active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <Download
                  className="h-5 w-5 text-stone-700 dark:text-stone-200 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm sm:text-base font-medium text-stone-900 dark:text-stone-50">
                  {isInstallable ? copy.installBtnLabel : copy.installAppRow}
                </span>
              </div>
              <ChevronIcon className="h-5 w-5 text-stone-400" aria-hidden="true" />
            </button>
          )}
        </section>
      </div>
    </div>
  );
};
