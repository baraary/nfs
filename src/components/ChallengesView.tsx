import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookmarkPlus,
  Check,
  FolderPlus,
  GripVertical,
  Minus,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  ChallengeItem,
  CustomPackage,
  DuotoneIconId,
  IconCategory,
  LanguageCode,
  TintId,
} from '../types/wellness';
import { TINT_OPTIONS } from '../utils/challengePresets';
import type { Translations } from '../utils/i18n';
import { DUOTONE_ICON_CATALOG, ICON_CATEGORIES } from '../utils/iconCatalog';
import { filterIcons, suggestIconsForQuery } from '../utils/iconSearch';
import { formatNumber, sanitizeNumericInput } from '../utils/numberFormat';
import type { NewChallengeDraft } from '../utils/wellnessLogic';
import { DuotoneChallengeIcon, TINT_STYLES } from './DuotoneIcons';

interface ChallengesViewProps {
  challenges: ChallengeItem[];
  packages: CustomPackage[];
  activePackageId: string;
  isDark: boolean;
  lang: LanguageCode;
  copy: Translations;
  onToggleEnabled: (challengeId: string) => void;
  onAddChallenge: (draft: NewChallengeDraft) => Promise<{ valid: boolean; error?: string }>;
  onUpdateChallenge: (
    challengeId: string,
    draft: NewChallengeDraft
  ) => Promise<{ valid: boolean; error?: string }>;
  onDeleteChallenge: (challengeId: string) => void;
  onReorderChallenge: (challengeId: string, direction: 'up' | 'down') => void;
  onMoveChallenge: (fromId: string, toId: string) => void;
  onCreatePackage: (
    name: string,
    challengeIds: string[]
  ) => Promise<{ valid: boolean; error?: string }>;
  onApplyPackage: (packageId: string) => void;
  onDeletePackage: (packageId: string) => void;
}

export const ChallengesView: React.FC<ChallengesViewProps> = ({
  challenges,
  packages,
  activePackageId,
  isDark,
  lang,
  copy,
  onToggleEnabled,
  onAddChallenge,
  onUpdateChallenge,
  onDeleteChallenge,
  onReorderChallenge,
  onMoveChallenge,
  onCreatePackage,
  onApplyPackage,
  onDeletePackage,
}) => {
  // Challenge creator & editor state
  const [showCreator, setShowCreator] = useState(false);
  const [editingChallengeId, setEditingChallengeId] = useState<string | null>(null);
  const [titleFa, setTitleFa] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [icon, setIcon] = useState<DuotoneIconId>('pilates-hundred');
  const [tint, setTint] = useState<TintId>('sage');
  const [manualIconPicked, setManualIconPicked] = useState(false);
  const [activeCategory, setActiveCategory] = useState<IconCategory | 'all'>('all');
  const [iconSearchQuery, setIconSearchQuery] = useState('');
  const [exerciseSearchQuery, setExerciseSearchQuery] = useState('');
  const [mode, setMode] = useState<'reps' | 'seconds'>('reps');
  const [target, setTarget] = useState('20');
  const [step, setStep] = useState('5');
  const [setsCount, setSetsCount] = useState('0');
  const [formError, setFormError] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  // Custom package creator state
  const [showPackageCreator, setShowPackageCreator] = useState(false);
  const [packageName, setPackageName] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    challenges.filter((c) => c.enabled).map((c) => c.id)
  );
  const [packageError, setPackageError] = useState<string | null>(null);

  const primaryTitleInput = lang === 'en' ? titleEn || titleFa : titleFa || titleEn;

  const smartSuggestions = useMemo(
    () => (primaryTitleInput.trim() ? suggestIconsForQuery(primaryTitleInput, 8) : []),
    [primaryTitleInput]
  );

  const filteredCatalogIcons = useMemo(
    () => filterIcons(activeCategory, iconSearchQuery),
    [activeCategory, iconSearchQuery]
  );

  const selectedIconMeta = useMemo(
    () => DUOTONE_ICON_CATALOG.find((m) => m.id === icon) ?? DUOTONE_ICON_CATALOG[0],
    [icon]
  );

  const sortedChallenges = useMemo(
    () => [...challenges].sort((a, b) => a.sortOrder - b.sortOrder),
    [challenges]
  );

  const filteredBySearch = useMemo(() => {
    const q = exerciseSearchQuery.trim().toLowerCase();
    if (!q) return sortedChallenges;
    return sortedChallenges.filter(
      (c) => c.titleFa.toLowerCase().includes(q) || c.titleEn.toLowerCase().includes(q)
    );
  }, [sortedChallenges, exerciseSearchQuery]);

  const enabledChallenges = useMemo(
    () => filteredBySearch.filter((c) => c.enabled),
    [filteredBySearch]
  );
  const archivedChallenges = useMemo(
    () => filteredBySearch.filter((c) => !c.enabled),
    [filteredBySearch]
  );

  useEffect(() => {
    if (
      !editingChallengeId &&
      !manualIconPicked &&
      primaryTitleInput.trim().length > 0 &&
      smartSuggestions.length > 0
    ) {
      setIcon(smartSuggestions[0].id);
      setTint(smartSuggestions[0].defaultTint);
    }
  }, [editingChallengeId, primaryTitleInput, smartSuggestions, manualIconPicked]);

  const resetChallengeForm = () => {
    setEditingChallengeId(null);
    setTitleFa('');
    setTitleEn('');
    setIcon('pilates-hundred');
    setTint('sage');
    setMode('reps');
    setTarget('20');
    setStep('5');
    setSetsCount('0');
    setManualIconPicked(false);
    setIconSearchQuery('');
    setFormError(null);
  };

  const handleOpenCreator = () => {
    if (showCreator && !editingChallengeId) {
      setShowCreator(false);
      return;
    }
    resetChallengeForm();
    setShowCreator(true);
  };

  const handleStartEdit = (ch: ChallengeItem) => {
    setEditingChallengeId(ch.id);
    setTitleFa(ch.titleFa);
    setTitleEn(ch.titleEn);
    setIcon(ch.icon);
    setTint(ch.tint);
    setMode(ch.mode);
    setTarget(String(ch.target));
    setStep(String(ch.step));
    setSetsCount(String(ch.setsCount ?? 0));
    setManualIconPicked(true);
    setFormError(null);
    setShowCreator(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPackageCreator = (prefillActiveOnly = false) => {
    setShowPackageCreator((prev) => {
      const next = prefillActiveOnly ? true : !prev;
      if (next) {
        setSelectedIds(challenges.filter((c) => c.enabled).map((c) => c.id));
        setPackageError(null);
        if (prefillActiveOnly) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
      return next;
    });
  };

  const togglePackageItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nudgeNumericString = (
    currentStr: string,
    delta: number,
    min: number,
    max: number,
    setter: (v: string) => void
  ) => {
    const base = Number(currentStr) || 0;
    const next = Math.max(min, Math.min(max, base + delta));
    setter(String(next));
  };

  const handleSubmitChallenge = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const draft: NewChallengeDraft = {
      titleFa: lang === 'en' ? titleEn || titleFa : titleFa,
      titleEn: titleEn || titleFa,
      icon,
      tint,
      mode,
      target: Number(target),
      step: Number(step),
      setsCount: Number(setsCount) || 0,
    };
    const res = editingChallengeId
      ? await onUpdateChallenge(editingChallengeId, draft)
      : await onAddChallenge(draft);

    if (!res.valid) {
      setFormError(
        res.error === 'invalid_target' ? copy.errorInvalidTarget : copy.errorTitleRequired
      );
      return;
    }
    resetChallengeForm();
    setShowCreator(false);
  };

  const handleSubmitPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    setPackageError(null);
    const res = await onCreatePackage(packageName, selectedIds);
    if (!res.valid) {
      setPackageError(
        res.error === 'package_items_required'
          ? copy.errorPackageItems
          : copy.errorPackageName
      );
      return;
    }
    setPackageName('');
    setShowPackageCreator(false);
  };

  const previewTint = TINT_STYLES[tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;
  const previewTitle =
    primaryTitleInput.trim() || (lang === 'en' ? selectedIconMeta.labelEn : selectedIconMeta.labelFa);
  const previewTarget = Math.max(1, Math.round(Number(target) || 20));
  const previewStep = Math.max(1, Math.round(Number(step) || 5));
  const previewUnit = mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;

  const renderChallengeRow = (ch: ChallengeItem, idx: number, total: number, allowReorder: boolean) => {
    const title = lang === 'en' ? ch.titleEn : ch.titleFa;
    const unit = ch.mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;
    const tintStyle = TINT_STYLES[ch.tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;

    return (
      <div
        key={ch.id}
        draggable={allowReorder}
        onDragStart={() => allowReorder && setDraggedId(ch.id)}
        onDragOver={(e) => {
          if (allowReorder) e.preventDefault();
        }}
        onDrop={() => {
          if (allowReorder && draggedId && draggedId !== ch.id) {
            onMoveChallenge(draggedId, ch.id);
          }
          setDraggedId(null);
        }}
        onDragEnd={() => setDraggedId(null)}
        className={`flex items-center justify-between gap-2 px-3.5 py-3.5 transition-colors ${
          draggedId === ch.id ? 'bg-stone-900/5 dark:bg-white/10' : ''
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {allowReorder && (
            <span className="hidden sm:flex text-stone-400 cursor-grab" aria-hidden="true">
              <GripVertical className="h-4 w-4" />
            </span>
          )}
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            style={{ backgroundColor: tintStyle.badgeBg }}
          >
            <DuotoneChallengeIcon
              icon={ch.icon}
              tint={ch.tint}
              isDark={isDark}
              size={26}
            />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-stone-900 dark:text-stone-50 truncate">
              {title}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {formatNumber(ch.target, lang)} {unit}
              {ch.setsCount && ch.setsCount > 1
                ? ` · ${formatNumber(ch.setsCount, lang)} ${lang === 'fa' ? 'ست' : 'sets'}`
                : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {allowReorder && (
            <>
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => onReorderChallenge(ch.id, 'up')}
                aria-label={copy.moveUpLabel(title)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-stone-500 hover:bg-stone-900/8 disabled:opacity-25 dark:text-stone-400 dark:hover:bg-white/10"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={idx === total - 1}
                onClick={() => onReorderChallenge(ch.id, 'down')}
                aria-label={copy.moveDownLabel(title)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-stone-500 hover:bg-stone-900/8 disabled:opacity-25 dark:text-stone-400 dark:hover:bg-white/10"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => handleStartEdit(ch)}
            aria-label={copy.editChallengeLabel(title)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 hover:bg-stone-900/8 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-stone-100 transition-colors"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={ch.enabled}
            aria-label={`${title} ${copy.activeLabel}`}
            onClick={() => onToggleEnabled(ch.id)}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
              ch.enabled ? 'bg-emerald-500' : 'bg-stone-300 dark:bg-stone-700'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                ch.enabled
                  ? lang === 'fa'
                    ? '-translate-x-5'
                    : 'translate-x-5'
                  : 'translate-x-0'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => onDeleteChallenge(ch.id)}
            aria-label={copy.deleteChallenge(title)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 hover:bg-rose-500/12 hover:text-rose-600 dark:text-stone-400 dark:hover:text-rose-400 transition-colors"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50">
            {copy.challengesTitle}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-xl">
            {copy.challengesSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleOpenPackageCreator(false)}
            className="glass-tile inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-100 transition-transform active:scale-95 whitespace-nowrap"
          >
            <FolderPlus className="h-4 w-4" aria-hidden="true" />
            <span>{copy.createPackageBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenCreator}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900 transition-transform active:scale-95 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{copy.addChallengeBtn}</span>
          </button>
        </div>
      </div>

      {/* Create Custom Package Form */}
      {showPackageCreator && (
        <form onSubmit={handleSubmitPackage} className="glass-surface rounded-3xl p-5 space-y-4">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
            {copy.newPackageTitle}
          </h2>

          <div>
            <label
              htmlFor="pkg-name"
              className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1.5"
            >
              {copy.packageNameLabel}
            </label>
            <input
              id="pkg-name"
              type="text"
              maxLength={60}
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Morning Pilates Flow' : 'مثلاً: روتین صبحگاهی پیلاتس'}
              className="w-full min-h-[44px] rounded-2xl border border-stone-900/12 dark:border-white/15 bg-white/70 dark:bg-white/8 px-3.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-stone-600 dark:text-stone-300">
              {copy.packageSelectItemsLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {challenges.map((ch) => {
                const checked = selectedIds.includes(ch.id);
                const title = lang === 'en' ? ch.titleEn : ch.titleFa;
                const unit = ch.mode === 'seconds' ? copy.secondsUnit : copy.repsUnit;
                const tintStyle =
                  TINT_STYLES[ch.tint]?.[isDark ? 'dark' : 'light'] ?? TINT_STYLES.sage.light;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => togglePackageItem(ch.id)}
                    aria-pressed={checked}
                    className={`flex items-center justify-between gap-2.5 rounded-2xl border p-2.5 text-start transition-all ${
                      checked
                        ? 'border-stone-900 bg-white/85 dark:border-white/80 dark:bg-white/15'
                        : 'border-transparent bg-white/45 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: tintStyle.badgeBg }}
                      >
                        <DuotoneChallengeIcon
                          icon={ch.icon}
                          tint={ch.tint}
                          isDark={isDark}
                          size={20}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-stone-900 dark:text-stone-50 truncate">
                          {title}
                        </p>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                          {formatNumber(ch.target, lang)} {unit}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        checked
                          ? 'border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900'
                          : 'border-stone-400/50'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {packageError && (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {packageError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setPackageError(null);
                setShowPackageCreator(false);
              }}
              className="glass-tile min-h-[44px] rounded-2xl px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-200"
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-2xl bg-stone-900 px-5 py-2 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900"
            >
              {copy.savePackage}
            </button>
          </div>
        </form>
      )}

      {/* Add / Edit Challenge Form with Stepper Buttons & Typing-Triggered Smart Suggestions */}
      {showCreator && (
        <form onSubmit={handleSubmitChallenge} className="glass-surface rounded-3xl p-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-50">
              {editingChallengeId ? copy.editChallengeTitle : copy.newChallengeTitle}
            </h2>
            <span className="text-xs font-medium text-stone-600 dark:text-stone-300">
              {lang === 'en' ? selectedIconMeta.labelEn : selectedIconMeta.labelFa}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              <div>
                <label
                  htmlFor="ch-name-fa"
                  className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1.5"
                >
                  {lang === 'en' ? copy.nameEnLabel : copy.nameFaLabel}
                </label>
                <input
                  id="ch-name-fa"
                  type="text"
                  maxLength={60}
                  value={lang === 'en' ? titleEn : titleFa}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (lang === 'en') setTitleEn(val);
                    else setTitleFa(val);
                    if (!val.trim()) setManualIconPicked(false);
                  }}
                  placeholder={lang === 'en' ? 'e.g. Diamond Push-up' : 'مثلاً: شنا الماسی یا اسکوات سومو'}
                  className="w-full min-h-[44px] rounded-2xl border border-stone-900/12 dark:border-white/15 bg-white/70 dark:bg-white/8 px-3.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>

              <div>
                <label
                  htmlFor="ch-name-alt"
                  className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1.5"
                >
                  {lang === 'en' ? copy.nameFaLabel : copy.nameEnLabel}
                </label>
                <input
                  id="ch-name-alt"
                  type="text"
                  maxLength={60}
                  value={lang === 'en' ? titleFa : titleEn}
                  onChange={(e) =>
                    lang === 'en' ? setTitleFa(e.target.value) : setTitleEn(e.target.value)
                  }
                  placeholder={lang === 'en' ? 'اختیاری' : 'Optional English title'}
                  className="w-full min-h-[44px] rounded-2xl border border-stone-900/12 dark:border-white/15 bg-white/70 dark:bg-white/8 px-3.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>
            </div>

            {/* Live Home Tile Preview */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400 mb-1.5">
                {copy.liveTilePreviewLabel}
              </p>
              <div className="glass-tile flex items-center justify-between gap-3 rounded-2xl p-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: previewTint.badgeBg }}
                  >
                    <DuotoneChallengeIcon icon={icon} tint={tint} isDark={isDark} size={26} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-stone-900 dark:text-stone-50 truncate">
                      {previewTitle}
                    </p>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                      {formatNumber(0, lang)} / {formatNumber(previewTarget, lang)} {previewUnit}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-stone-900/8 dark:bg-white/10 px-2.5 py-1 text-[11px] font-medium text-stone-800 dark:text-stone-100 tabular-nums">
                  {copy.addStep(previewStep, previewUnit)}
                </span>
              </div>
            </div>
          </div>

          {/* Typing-Triggered Smart Icon Suggestions */}
          <div className="space-y-2 rounded-2xl bg-white/45 dark:bg-white/5 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
              <span>{copy.smartSuggestionsLabel}</span>
            </div>

            {smartSuggestions.length === 0 ? (
              <p
                className="text-xs text-stone-500 dark:text-stone-400"
                data-testid="smart-suggestions-empty"
              >
                {copy.smartSuggestionsHint}
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" data-testid="smart-icon-suggestions">
                {smartSuggestions.map((opt) => {
                  const selected = icon === opt.id;
                  const label = lang === 'en' ? opt.labelEn : opt.labelFa;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setIcon(opt.id);
                        setTint(opt.defaultTint);
                        setManualIconPicked(true);
                      }}
                      aria-pressed={selected}
                      className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-2.5 py-1.5 text-start transition-all ${
                        selected
                          ? 'border-stone-900 bg-white shadow-sm dark:border-white dark:bg-white/15'
                          : 'border-transparent bg-white/55 dark:bg-white/6 hover:bg-white/80 dark:hover:bg-white/12'
                      }`}
                    >
                      <DuotoneChallengeIcon
                        icon={opt.id}
                        tint={selected ? tint : opt.defaultTint}
                        isDark={isDark}
                        size={24}
                        className="shrink-0"
                      />
                      <span className="text-xs font-medium text-stone-800 dark:text-stone-100 truncate">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Full 164 Duotone Icon Library with Search & Category Tabs */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300">
                {copy.iconPickerLabel} ({formatNumber(filteredCatalogIcons.length, lang)})
              </p>

              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={iconSearchQuery}
                  onChange={(e) => setIconSearchQuery(e.target.value)}
                  placeholder={copy.searchIconsPlaceholder}
                  aria-label={copy.searchIconsPlaceholder}
                  className="w-full min-h-[38px] rounded-xl border border-stone-900/10 dark:border-white/15 bg-white/65 dark:bg-white/8 ps-9 pe-3 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>
            </div>

            <div data-no-swipe="true" className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {ICON_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={active}
                    className={`min-h-[34px] shrink-0 rounded-xl px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                        : 'bg-white/55 text-stone-700 hover:bg-white/80 dark:bg-white/8 dark:text-stone-300 dark:hover:bg-white/15'
                    }`}
                  >
                    {lang === 'en' ? cat.labelEn : cat.labelFa}
                  </button>
                );
              })}
            </div>

            <div className="max-h-60 overflow-y-auto rounded-2xl bg-white/35 dark:bg-white/4 p-2">
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
                {filteredCatalogIcons.map((opt) => {
                  const selected = icon === opt.id;
                  const label = lang === 'en' ? opt.labelEn : opt.labelFa;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      title={label}
                      aria-label={label}
                      aria-pressed={selected}
                      onClick={() => {
                        setIcon(opt.id);
                        setTint(opt.defaultTint);
                        setManualIconPicked(true);
                      }}
                      className={`flex flex-col items-center justify-center gap-1 rounded-2xl border p-1.5 min-h-[58px] transition-all ${
                        selected
                          ? 'border-stone-900 bg-white dark:border-white dark:bg-white/15 scale-[1.03] shadow-sm'
                          : 'border-transparent bg-white/50 dark:bg-white/5 hover:bg-white/75 dark:hover:bg-white/10'
                      }`}
                    >
                      <DuotoneChallengeIcon
                        icon={opt.id}
                        tint={selected ? tint : opt.defaultTint}
                        isDark={isDark}
                        size={26}
                      />
                      <span className="w-full truncate text-center text-[10px] text-stone-700 dark:text-stone-300">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Glass Tint & Mode */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300 mb-2">
                {copy.tintPickerLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {TINT_OPTIONS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTint(t.id)}
                    aria-label={lang === 'en' ? t.labelEn : t.labelFa}
                    aria-pressed={tint === t.id}
                    className={`h-9 w-9 rounded-full border-2 transition-transform ${
                      tint === t.id ? 'border-stone-900 dark:border-white scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: t.swatchHex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300 mb-2">
                {copy.modeLabel}
              </p>
              <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-stone-900/6 dark:bg-white/8 p-1">
                <button
                  type="button"
                  onClick={() => setMode('reps')}
                  className={`min-h-[38px] rounded-xl text-xs font-medium transition-colors ${
                    mode === 'reps'
                      ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {copy.modeReps}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('seconds')}
                  className={`min-h-[38px] rounded-xl text-xs font-medium transition-colors ${
                    mode === 'seconds'
                      ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-800 dark:text-stone-50'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {copy.modeSeconds}
                </button>
              </div>
            </div>
          </div>

          {/* Numeric Inputs with - / + Quick Steppers */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="ch-target"
                className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1.5"
              >
                {copy.targetLabel}
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => nudgeNumericString(target, -5, 1, 3600, setTarget)}
                  aria-label={`${copy.targetLabel} -`}
                  className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-700 dark:text-stone-200 active:scale-90"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <input
                  id="ch-target"
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(target, lang)}
                  onChange={(e) => setTarget(sanitizeNumericInput(e.target.value))}
                  placeholder={formatNumber('20', lang)}
                  className="w-full min-h-[42px] rounded-xl border border-stone-900/12 dark:border-white/15 bg-white/70 dark:bg-white/8 px-2 text-center text-sm font-semibold text-stone-900 dark:text-stone-100 tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => nudgeNumericString(target, 5, 1, 3600, setTarget)}
                  aria-label={`${copy.targetLabel} +`}
                  className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-700 dark:text-stone-200 active:scale-90"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="ch-step"
                className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1.5"
              >
                {copy.stepLabel}
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => nudgeNumericString(step, -1, 1, 300, setStep)}
                  aria-label={`${copy.stepLabel} -`}
                  className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-700 dark:text-stone-200 active:scale-90"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <input
                  id="ch-step"
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(step, lang)}
                  onChange={(e) => setStep(sanitizeNumericInput(e.target.value))}
                  placeholder={formatNumber('5', lang)}
                  className="w-full min-h-[42px] rounded-xl border border-stone-900/12 dark:border-white/15 bg-white/70 dark:bg-white/8 px-2 text-center text-sm font-semibold text-stone-900 dark:text-stone-100 tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => nudgeNumericString(step, 1, 1, 300, setStep)}
                  aria-label={`${copy.stepLabel} +`}
                  className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-700 dark:text-stone-200 active:scale-90"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
                {copy.stepHelper}
              </p>
            </div>

            <div>
              <label
                htmlFor="ch-sets"
                className="block text-xs font-medium text-stone-600 dark:text-stone-300 mb-1.5"
              >
                {copy.setsCountLabel}
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => nudgeNumericString(setsCount, -1, 0, 20, setSetsCount)}
                  aria-label={`${copy.setsCountLabel} -`}
                  className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-700 dark:text-stone-200 active:scale-90"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <input
                  id="ch-sets"
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(setsCount, lang)}
                  onChange={(e) => setSetsCount(sanitizeNumericInput(e.target.value))}
                  placeholder={formatNumber('0', lang)}
                  className="w-full min-h-[42px] rounded-xl border border-stone-900/12 dark:border-white/15 bg-white/70 dark:bg-white/8 px-2 text-center text-sm font-semibold text-stone-900 dark:text-stone-100 tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => nudgeNumericString(setsCount, 1, 0, 20, setSetsCount)}
                  aria-label={`${copy.setsCountLabel} +`}
                  className="glass-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-stone-700 dark:text-stone-200 active:scale-90"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
                {copy.setsHelper}
              </p>
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                resetChallengeForm();
                setShowCreator(false);
              }}
              className="glass-tile min-h-[44px] rounded-2xl px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-200"
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-2xl bg-stone-900 px-5 py-2 text-sm font-medium text-white dark:bg-stone-100 dark:text-stone-900"
            >
              {editingChallengeId ? copy.updateChallenge : copy.saveChallenge}
            </button>
          </div>
        </form>
      )}

      {/* Split Layout on Desktop: Left = My Custom Packages, Right = Active & Archived Challenge Tiles */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <section className="space-y-3 lg:col-span-5" data-testid="custom-packages-section">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h2 className="text-sm font-semibold text-stone-700 dark:text-stone-300">
              {copy.myPackagesHeading}
            </h2>
            {challenges.some((c) => c.enabled) && (
              <button
                type="button"
                onClick={() => handleOpenPackageCreator(true)}
                className="inline-flex items-center gap-1 rounded-xl bg-stone-900/6 dark:bg-white/10 px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-900/12 transition-colors"
              >
                <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.saveRoutineAsPackageBtn}</span>
              </button>
            )}
          </div>

          {packages.length === 0 ? (
            <div className="glass-surface rounded-3xl p-5 space-y-3">
              <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {copy.packageEmpty}
              </p>
              <button
                type="button"
                onClick={() => handleOpenPackageCreator(false)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-stone-900/8 dark:bg-white/10 px-3.5 text-xs font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-900/14 dark:hover:bg-white/16 transition-colors"
              >
                <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.createPackageBtn}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {packages.map((pkg) => {
                const isSelected = activePackageId === pkg.id;
                const pkgItems = challenges.filter((c) => pkg.challengeIds.includes(c.id));
                return (
                  <div
                    key={pkg.id}
                    className={`glass-tile relative flex items-start justify-between gap-2 rounded-3xl p-4 transition-all ${
                      isSelected ? 'ring-2 ring-stone-900 dark:ring-white/80' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onApplyPackage(pkg.id)}
                      aria-pressed={isSelected}
                      className="flex-1 min-w-0 text-start focus-visible:outline-none"
                    >
                      <div className="flex items-center gap-2">
                        <p className="text-base font-semibold text-stone-900 dark:text-stone-50 truncate">
                          {pkg.name}
                        </p>
                        {isSelected && (
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400 tabular-nums">
                        {copy.packageItemsCount(pkgItems.length)}
                      </p>

                      {pkgItems.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          {pkgItems.slice(0, 6).map((pi) => {
                            const tintStyle =
                              TINT_STYLES[pi.tint]?.[isDark ? 'dark' : 'light'] ??
                              TINT_STYLES.sage.light;
                            return (
                              <span
                                key={pi.id}
                                className="flex h-8 w-8 items-center justify-center rounded-xl"
                                style={{ backgroundColor: tintStyle.badgeBg }}
                              >
                                <DuotoneChallengeIcon
                                  icon={pi.icon}
                                  tint={pi.tint}
                                  isDark={isDark}
                                  size={18}
                                />
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeletePackage(pkg.id)}
                      aria-label={copy.deletePackage(pkg.name)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-stone-500 hover:bg-rose-500/12 hover:text-rose-600 dark:text-stone-400 dark:hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Active & Archived Challenge Items List with Search Filter */}
        <section className="space-y-4 lg:col-span-7">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={exerciseSearchQuery}
              onChange={(e) => setExerciseSearchQuery(e.target.value)}
              placeholder={copy.searchExercisesPlaceholder}
              aria-label={copy.searchExercisesPlaceholder}
              className="glass-tile w-full min-h-[42px] rounded-2xl ps-10 pe-4 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>

          <div className="space-y-3">
            <h2 className="px-1 text-sm font-semibold text-stone-700 dark:text-stone-300">
              {copy.activeItemsHeading}
            </h2>
            {enabledChallenges.length === 0 ? (
              <div className="glass-surface rounded-3xl p-5 text-xs text-stone-500 dark:text-stone-400 text-center">
                {copy.noExercisesMatchSearch}
              </div>
            ) : (
              <div className="glass-surface rounded-3xl divide-y divide-stone-900/6 dark:divide-white/8 overflow-hidden">
                {enabledChallenges.map((ch, idx) =>
                  renderChallengeRow(ch, idx, enabledChallenges.length, true)
                )}
              </div>
            )}
          </div>

          {archivedChallenges.length > 0 && (
            <div className="space-y-2.5">
              <div className="px-1">
                <h2 className="text-sm font-semibold text-stone-600 dark:text-stone-400">
                  {copy.archivedItemsHeading(archivedChallenges.length)}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {copy.archivedHistoryNote}
                </p>
              </div>
              <div className="glass-surface rounded-3xl divide-y divide-stone-900/6 dark:divide-white/8 overflow-hidden opacity-85">
                {archivedChallenges.map((ch, idx) =>
                  renderChallengeRow(ch, idx, archivedChallenges.length, false)
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
