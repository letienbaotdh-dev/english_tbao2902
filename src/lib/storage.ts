import { useCallback, useEffect, useMemo, useState } from "react"
import { LISTENING_PART_1 } from "@/data/listeningPart1"
import { LISTENING_PART_2 } from "@/data/listeningPart2"
import { LISTENING_PART_3 } from "@/data/listeningPart3"
import { READING_PART_1 } from "@/data/readingPart1"
import { READING_PART_2 } from "@/data/readingPart2"
import { SPEAKING_ITEMS } from "@/data/speaking"
import { WRITING_PART_1 } from "@/data/writingPart1"
import { WRITING_PART_2 } from "@/data/writingPart2"
import type { SectionId } from "@/data/types"

const STORAGE_KEY = "eng1_liquid_study_state_v1"

export interface StudyState {
  mcqAnswers: Record<string, number>
  tfAnswers: Record<string, boolean>
  gapAnswers: Record<string, string>
  writingP1Drafts: Record<string, string>
  speakingDone: Record<string, boolean>
  bookmarks: Record<string, boolean>
  checkedGroups: Record<string, boolean>
  theme: "dark" | "light"
}

const DEFAULT_STATE: StudyState = {
  mcqAnswers: {},
  tfAnswers: {},
  gapAnswers: {},
  writingP1Drafts: {},
  speakingDone: {},
  bookmarks: {},
  checkedGroups: {},
  theme: "dark",
}

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<StudyState>
    return {
      ...DEFAULT_STATE,
      ...parsed,
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function normalizeWord(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"’]/g, "")
    .replace(/\s+/g, " ")
}

export function isGapCorrect(
  userInput: string,
  answer: string,
  accepted?: string[]
): boolean {
  const norm = normalizeWord(userInput)
  if (!norm) return false
  const validList = [answer, ...(accepted ?? [])].map(normalizeWord)
  return validList.includes(norm)
}

export interface SectionProgress {
  answered: number
  correct: number
  total: number
  percent: number
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    if (state.theme === "light") {
      root.classList.add("light")
      root.classList.remove("dark")
    } else {
      root.classList.remove("light")
      root.classList.add("dark")
    }
  }, [state.theme])

  const setMcqAnswer = useCallback((questionId: string, optionIndex: number) => {
    setState((prev) => ({
      ...prev,
      mcqAnswers: { ...prev.mcqAnswers, [questionId]: optionIndex },
    }))
  }, [])

  const setTfAnswer = useCallback((questionId: string, value: boolean) => {
    setState((prev) => ({
      ...prev,
      tfAnswers: { ...prev.tfAnswers, [questionId]: value },
    }))
  }, [])

  const setGapAnswer = useCallback((questionId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      gapAnswers: { ...prev.gapAnswers, [questionId]: value },
    }))
  }, [])

  const setWritingP1Draft = useCallback((questionId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      writingP1Drafts: { ...prev.writingP1Drafts, [questionId]: value },
    }))
  }, [])

  const toggleSpeakingDone = useCallback((questionId: string) => {
    setState((prev) => ({
      ...prev,
      speakingDone: {
        ...prev.speakingDone,
        [questionId]: !prev.speakingDone[questionId],
      },
    }))
  }, [])

  const toggleBookmark = useCallback((itemId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: {
        ...prev.bookmarks,
        [itemId]: !prev.bookmarks[itemId],
      },
    }))
  }, [])

  const setGroupChecked = useCallback((groupId: string, checked: boolean) => {
    setState((prev) => ({
      ...prev,
      checkedGroups: { ...prev.checkedGroups, [groupId]: checked },
    }))
  }, [])

  const resetGroupAnswers = useCallback((groupId: string, questionIds: string[]) => {
    setState((prev) => {
      const mcqAnswers = { ...prev.mcqAnswers }
      const tfAnswers = { ...prev.tfAnswers }
      const gapAnswers = { ...prev.gapAnswers }
      for (const id of questionIds) {
        delete mcqAnswers[id]
        delete tfAnswers[id]
        delete gapAnswers[id]
      }
      return {
        ...prev,
        mcqAnswers,
        tfAnswers,
        gapAnswers,
        checkedGroups: { ...prev.checkedGroups, [groupId]: false },
      }
    })
  }, [])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }))
  }, [])

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }))
  }, [])

  const progressBySection = useMemo<Record<SectionId, SectionProgress>>(() => {
    const calcMcq = (items: { id: string; answer: number }[]): SectionProgress => {
      let answered = 0
      let correct = 0
      for (const q of items) {
        const val = state.mcqAnswers[q.id]
        if (val !== undefined) {
          answered += 1
          if (val === q.answer) correct += 1
        }
      }
      const total = items.length
      return {
        answered,
        correct,
        total,
        percent: total ? Math.round((answered / total) * 100) : 0,
      }
    }

    const rp1 = calcMcq(READING_PART_1.flatMap((p) => p.questions))
    const rp2 = calcMcq(READING_PART_2.flatMap((p) => p.questions))
    const lp1 = calcMcq(LISTENING_PART_1.flatMap((t) => t.questions))

    const lp2All = LISTENING_PART_2.flatMap((t) => t.questions)
    let lp2Ans = 0
    let lp2Cor = 0
    for (const q of lp2All) {
      const val = state.tfAnswers[q.id]
      if (val !== undefined) {
        lp2Ans += 1
        if (val === q.answer) lp2Cor += 1
      }
    }
    const lp2: SectionProgress = {
      answered: lp2Ans,
      correct: lp2Cor,
      total: lp2All.length,
      percent: lp2All.length ? Math.round((lp2Ans / lp2All.length) * 100) : 0,
    }

    const lp3All = LISTENING_PART_3.flatMap((t) => t.questions)
    let lp3Ans = 0
    let lp3Cor = 0
    for (const q of lp3All) {
      const val = state.gapAnswers[q.id]
      if (val && val.trim().length > 0) {
        lp3Ans += 1
        if (isGapCorrect(val, q.answer, q.accepted)) lp3Cor += 1
      }
    }
    const lp3: SectionProgress = {
      answered: lp3Ans,
      correct: lp3Cor,
      total: lp3All.length,
      percent: lp3All.length ? Math.round((lp3Ans / lp3All.length) * 100) : 0,
    }

    const spkDone = SPEAKING_ITEMS.filter((s) => state.speakingDone[s.id]).length
    const speaking: SectionProgress = {
      answered: spkDone,
      correct: spkDone,
      total: SPEAKING_ITEMS.length,
      percent: Math.round((spkDone / SPEAKING_ITEMS.length) * 100),
    }

    const wp1Done = WRITING_PART_1.filter(
      (w) => (state.writingP1Drafts[w.id] ?? "").trim().length >= 8
    ).length
    const wp1: SectionProgress = {
      answered: wp1Done,
      correct: wp1Done,
      total: WRITING_PART_1.length,
      percent: Math.round((wp1Done / WRITING_PART_1.length) * 100),
    }

    const wp2 = calcMcq(WRITING_PART_2)

    const allSections = [rp1, rp2, lp1, lp2, lp3, speaking, wp1, wp2]
    const totalAnswered = allSections.reduce((s, x) => s + x.answered, 0)
    const totalCorrect = allSections.reduce((s, x) => s + x.correct, 0)
    const totalItems = allSections.reduce((s, x) => s + x.total, 0)

    return {
      overview: {
        answered: totalAnswered,
        correct: totalCorrect,
        total: totalItems,
        percent: totalItems ? Math.round((totalAnswered / totalItems) * 100) : 0,
      },
      "reading-p1": rp1,
      "reading-p2": rp2,
      "listening-p1": lp1,
      "listening-p2": lp2,
      "listening-p3": lp3,
      speaking,
      "writing-p1": wp1,
      "writing-p2": wp2,
    }
  }, [state])

  const bookmarkCount = useMemo(
    () => Object.values(state.bookmarks).filter(Boolean).length,
    [state.bookmarks]
  )

  return {
    state,
    progressBySection,
    bookmarkCount,
    setMcqAnswer,
    setTfAnswer,
    setGapAnswer,
    setWritingP1Draft,
    toggleSpeakingDone,
    toggleBookmark,
    setGroupChecked,
    resetGroupAnswers,
    toggleTheme,
    resetAllProgress,
  }
}
