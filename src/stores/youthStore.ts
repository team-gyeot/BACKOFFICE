import { create } from 'zustand'

export const previewDate = '2026-12-15'

type YouthBase = { id: string; alias: string }

export type ActiveYouth = YouthBase & {
  status: '참여 중'
  nickname: string
  startedAt: string
  recordedDays: number
  lastRecord: string
  nextLesson: string
}

export type PendingYouth = YouthBase & { status: '초대 대기'; link: string }
export type Youth =
  ActiveYouth | PendingYouth | (YouthBase & { status: '참여 중지'; nickname: string })

const initialYouth: Youth[] = [
  {
    id: 'sky',
    alias: 'ㄱㅎ',
    status: '참여 중',
    nickname: '하늘',
    startedAt: '12월 1일',
    recordedDays: 13,
    lastRecord: '오늘',
    nextLesson: '2026-12-17',
  },
  {
    id: 'sea',
    alias: 'ㅇㅂ',
    status: '참여 중',
    nickname: '바다',
    startedAt: '12월 1일',
    recordedDays: 15,
    lastRecord: '오늘',
    nextLesson: '2026-12-18',
  },
  {
    id: 'tree',
    alias: 'ㅈㄴ',
    status: '참여 중',
    nickname: '나무',
    startedAt: '12월 2일',
    recordedDays: 6,
    lastRecord: '4일 전',
    nextLesson: '2026-12-19',
  },
  {
    id: 'cloud',
    alias: 'ㅊㄱ',
    status: '참여 중',
    nickname: '구름',
    startedAt: '12월 3일',
    recordedDays: 11,
    lastRecord: '어제',
    nextLesson: '2026-12-20',
  },
  {
    id: 'pending',
    alias: 'ㅂㅅ',
    status: '초대 대기',
    link: 'https://preview.invalid/join/sample',
  },
]

export function createPreviewId() {
  return crypto.getRandomValues(new Uint32Array(2)).join('-')
}

export function createPreviewLink(kind: 'join' | 'recover') {
  return `https://preview.invalid/${kind}/${createPreviewId()}`
}

type YouthState = {
  members: Youth[]
  reset: () => void
  add: (member: PendingYouth) => void
  replaceInvite: (id: string, link: string) => void
  changeLesson: (id: string, nextLesson: string) => void
  stop: (id: string) => void
}

export const useYouthStore = create<YouthState>((set) => ({
  members: initialYouth,
  reset: () => set({ members: initialYouth }),
  add: (member) =>
    set(({ members }) => ({
      members: members.some(({ id }) => id === member.id) ? members : [...members, member],
    })),
  replaceInvite: (id, link) =>
    set(({ members }) => ({
      members: members.map((member) =>
        member.id === id && member.status === '초대 대기' ? { ...member, link } : member,
      ),
    })),
  changeLesson: (id, nextLesson) =>
    set(({ members }) => ({
      members: members.map((member) =>
        member.id === id && member.status === '참여 중' ? { ...member, nextLesson } : member,
      ),
    })),
  stop: (id) =>
    set(({ members }) => ({
      members: members.map((member) =>
        member.id === id && member.status === '참여 중'
          ? { id, alias: member.alias, nickname: member.nickname, status: '참여 중지' }
          : member,
      ),
    })),
}))
