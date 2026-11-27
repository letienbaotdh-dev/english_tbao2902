export type SectionId =
  | "overview"
  | "reading-p1"
  | "reading-p2"
  | "listening-p1"
  | "listening-p2"
  | "listening-p3"
  | "speaking"
  | "writing-p1"
  | "writing-p2"

export interface McqQuestion {
  id: string
  number: number
  prompt: string
  options: [string, string, string] | [string, string, string, string]
  answer: number // 0=A, 1=B, 2=C, 3=D
  explanation: string
  evidence?: string
}

export interface ReadingPassage {
  id: string
  number: number
  title: string
  instruction: string
  passage: string
  questions: McqQuestion[]
}

export interface ListeningMcqTest {
  id: string
  number: number
  audioFile: string
  instruction: string
  example: string
  transcript: string
  questions: McqQuestion[]
}

export interface ListeningTfQuestion {
  id: string
  number: number
  statement: string
  answer: boolean // true = A (True), false = B (False)
  explanation: string
}

export interface ListeningTfTest {
  id: string
  number: number
  audioFile: string
  instruction: string
  transcript: string
  questions: ListeningTfQuestion[]
}

export interface ListeningGapQuestion {
  id: string
  number: number
  sentence: string
  answer: string
  accepted?: string[]
  explanation: string
}

export interface ListeningGapTest {
  id: string
  number: number
  audioFile: string
  instruction: string
  transcript: string
  questions: ListeningGapQuestion[]
}

export interface SpeakingItem {
  id: string
  number: number
  question: string
  topic: string
  sampleAnswer: string
  vietnameseMeaning: string
  keyPhrase: string
}

export interface WritingP1Item {
  id: string
  number: number
  question: string
  sampleAnswer: string
  structureHint: string
  vietnameseMeaning: string
}

export interface WritingP2Item {
  id: string
  number: number
  chunks: string[]
  options: [string, string, string, string]
  answer: number // 0=A, 1=B, 2=C, 3=D
  explanation: string
}

export interface SectionMeta {
  id: SectionId
  shortLabel: string
  label: string
  subtitle: string
  count: number
  group: "home" | "reading" | "listening" | "speaking" | "writing"
}

export const SECTIONS: SectionMeta[] = [
  {
    id: "overview",
    shortLabel: "Tổng quan",
    label: "Tổng quan lộ trình",
    subtitle: "Toàn bộ 830 câu ngân hàng Tiếng Anh 1",
    count: 830,
    group: "home",
  },
  {
    id: "reading-p1",
    shortLabel: "Read P1",
    label: "Reading – Part 1",
    subtitle: "20 bài đọc điền từ (100 câu)",
    count: 100,
    group: "reading",
  },
  {
    id: "reading-p2",
    shortLabel: "Read P2",
    label: "Reading – Part 2",
    subtitle: "20 bài đọc hiểu chi tiết (100 câu)",
    count: 100,
    group: "reading",
  },
  {
    id: "listening-p1",
    shortLabel: "Listen P1",
    label: "Listening – Part 1",
    subtitle: "20 bài nghe trắc nghiệm A/B/C (100 câu)",
    count: 100,
    group: "listening",
  },
  {
    id: "listening-p2",
    shortLabel: "Listen P2",
    label: "Listening – Part 2",
    subtitle: "14 bài nghe Đúng / Sai (70 câu)",
    count: 70,
    group: "listening",
  },
  {
    id: "listening-p3",
    shortLabel: "Listen P3",
    label: "Listening – Part 3",
    subtitle: "12 bài nghe điền 1 từ (60 câu)",
    count: 60,
    group: "listening",
  },
  {
    id: "speaking",
    shortLabel: "Speaking",
    label: "Speaking",
    subtitle: "200 câu hỏi phản xạ & mẫu trả lời",
    count: 200,
    group: "speaking",
  },
  {
    id: "writing-p1",
    shortLabel: "Write P1",
    label: "Writing – Part 1",
    subtitle: "100 câu viết 1 câu hoàn chỉnh",
    count: 100,
    group: "writing",
  },
  {
    id: "writing-p2",
    shortLabel: "Write P2",
    label: "Writing – Part 2",
    subtitle: "100 câu sắp xếp trật tự từ (Word Order)",
    count: 100,
    group: "writing",
  },
]
