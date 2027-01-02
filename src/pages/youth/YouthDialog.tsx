import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button/Button'
import { TextField } from '@/components/ui/TextField/TextField'
import {
  createPreviewLink,
  createPreviewId,
  previewDate,
  useYouthStore,
  type ActiveYouth,
  type PendingYouth,
} from '@/stores/youthStore'
import * as styles from './YouthPage.css.ts'

export type YouthAction =
  | { kind: 'add' }
  | { kind: 'resend'; member: PendingYouth }
  | { kind: 'recover' | 'stop' | 'lesson'; member: ActiveYouth }

type Props = { action: YouthAction; onClose: () => void }

export function YouthDialog({ action, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [invite, setInvite] = useState<PendingYouth | null>(null)
  const [confirmClose, setConfirmClose] = useState(false)
  const [error, setError] = useState('')
  const [copying, setCopying] = useState(false)
  const [recovery] = useState(() => (action.kind === 'recover' ? createPreviewLink('recover') : ''))
  const store = useYouthStore()

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  useLayoutEffect(() => {
    if (invite) dialog.current?.querySelector('button')?.focus()
  }, [invite, confirmClose])

  function issueLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const alias = String(new FormData(event.currentTarget).get('alias')).trim()
    if (!alias) {
      setError('구분용 이름을 입력해 주세요.')
      dialog.current?.querySelector('input')?.focus()
      return
    }
    setError('')
    setInvite({
      id: createPreviewId(),
      alias,
      status: '초대 대기',
      link: createPreviewLink('join'),
    })
  }

  function finishInvite() {
    if (invite && action.kind === 'add') store.add(invite)
    onClose()
  }

  async function copyLink(link: string) {
    setCopying(true)
    setError('')
    try {
      await navigator.clipboard.writeText(link)
      toast.success('링크를 복사했어요', { position: 'bottom-center', duration: 2000 })
      if (action.kind === 'recover') onClose()
    } catch {
      setError('링크를 복사하지 못했어요. 다시 시도해 주세요.')
    } finally {
      setCopying(false)
    }
  }

  function saveLesson(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (action.kind !== 'lesson') return
    const date = String(new FormData(event.currentTarget).get('lesson'))
    if (!date || date < previewDate) {
      setError('기준일 당일이나 이후의 날짜를 선택해 주세요.')
      dialog.current?.querySelector('input')?.focus()
      return
    }
    store.changeLesson(action.member.id, date)
    onClose()
  }

  function requestClose() {
    if (copying) return
    if (invite && action.kind === 'add') setConfirmClose(!confirmClose)
    else onClose()
  }

  const cancel = (
    <Button variant="outline" size="sm" fullWidth onClick={onClose} disabled={copying}>
      취소
    </Button>
  )
  const copyError = error && (
    <p role="alert" className={styles.error}>
      {error}
    </p>
  )

  function renderBody() {
    if (confirmClose) {
      return (
        <>
          <h2 id="youth-dialog-title" className={styles.dialogTitle}>
            초대를 완료하고 닫을까요?
          </h2>
          <p>{invite?.alias} 청년을 초대 대기 명단에 추가해요.</p>
          <div className={styles.buttons}>
            <Button size="sm" variant="outline" fullWidth onClick={() => setConfirmClose(false)}>
              계속 보기
            </Button>
            <Button size="sm" fullWidth onClick={finishInvite}>
              완료하고 닫기
            </Button>
          </div>
        </>
      )
    }

    if (invite) {
      return (
        <>
          <h2 id="youth-dialog-title" className={styles.dialogTitle}>
            링크를 만들었어요
          </h2>
          <p>{invite.alias} 청년에게 보내 주세요. 7일 동안 한 번만 쓸 수 있어요.</p>
          <div className={styles.linkBox}>
            <span className={styles.linkText}>{invite.link}</span>
            <Button
              size="sm"
              variant="secondary"
              isLoading={copying}
              onClick={() => copyLink(invite.link)}
            >
              복사
            </Button>
          </div>
          {copyError}
          <p className={styles.hint}>미리보기용 링크예요. 청년이 참여하면 닉네임이 함께 보여요.</p>
          <Button size="sm" fullWidth disabled={copying} onClick={finishInvite}>
            완료
          </Button>
        </>
      )
    }

    if (action.kind === 'add') {
      return (
        <form className={styles.dialogBody} onSubmit={issueLink} noValidate>
          <h2 id="youth-dialog-title" className={styles.dialogTitle}>
            청년 추가
          </h2>
          <p>구분용 이름은 재정메이트만 봐요. 실명 대신 이니셜이나 별칭을 써 주세요.</p>
          <TextField
            label="구분용 이름"
            name="alias"
            placeholder="예: ㄱㅎ, 목요일 A"
            required
            error={error}
            onChange={() => setError('')}
            autoComplete="off"
          />
          <div className={styles.buttons}>
            {cancel}
            <Button type="submit" size="sm" fullWidth>
              링크 만들기
            </Button>
          </div>
        </form>
      )
    }

    if (action.kind === 'resend') {
      return (
        <>
          <h2 id="youth-dialog-title" className={styles.dialogTitle}>
            링크 다시 보내기
          </h2>
          <p>구분 {action.member.alias} · 새 링크를 만들면 이전 링크는 만료돼요.</p>
          <div className={styles.buttons}>
            {cancel}
            <Button
              size="sm"
              fullWidth
              onClick={() => {
                const link = createPreviewLink('join')
                store.replaceInvite(action.member.id, link)
                setInvite({ ...action.member, link })
                void copyLink(link)
              }}
            >
              링크 만들기
            </Button>
          </div>
        </>
      )
    }

    const { member } = action
    if (action.kind === 'recover') {
      return (
        <>
          <h2 id="youth-dialog-title" className={styles.dialogTitle}>
            {member.nickname} 님을 다시 연결할까요?
          </h2>
          <p>
            본인인지 먼저 확인해 주세요. 링크는 24시간 동안 한 번만 쓸 수 있고, 연결되면 예전 기기
            접속은 끊겨요.
          </p>
          <p className={styles.hint}>
            구분 {member.alias} · 마지막 기록 {member.lastRecord}
          </p>
          <p className={styles.hint}>미리보기에서는 테스트 링크만 복사해요.</p>
          {copyError}
          <div className={styles.buttons}>
            {cancel}
            <Button size="sm" fullWidth isLoading={copying} onClick={() => copyLink(recovery)}>
              링크 복사
            </Button>
          </div>
        </>
      )
    }

    if (action.kind === 'lesson') {
      return (
        <form className={styles.dialogBody} onSubmit={saveLesson} noValidate>
          <h2 id="youth-dialog-title" className={styles.dialogTitle}>
            {member.nickname} 님의 다음 수업일
          </h2>
          <TextField
            type="date"
            name="lesson"
            label="다음 수업일"
            required
            min={previewDate}
            defaultValue={member.nextLesson}
            error={error}
            onChange={() => setError('')}
          />
          <p className={styles.hint}>미리보기 기준일은 {previewDate}이에요.</p>
          <div className={styles.buttons}>
            {cancel}
            <Button type="submit" size="sm" fullWidth>
              저장
            </Button>
          </div>
        </form>
      )
    }

    return (
      <>
        <h2 id="youth-dialog-title" className={styles.dialogTitle}>
          {member.nickname} 님의 참여를 중지할까요?
        </h2>
        <p>기록이 바로 재정메이트 화면에서 사라져요. 다시 참여하려면 새 링크가 필요해요.</p>
        <div className={styles.buttons}>
          {cancel}
          <Button
            variant="caution"
            size="sm"
            fullWidth
            onClick={() => {
              store.stop(member.id)
              onClose()
            }}
          >
            참여 중지
          </Button>
        </div>
      </>
    )
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="youth-dialog-title"
      className={styles.dialog}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
    >
      <div className={styles.dialogBody}>{renderBody()}</div>
    </dialog>
  )
}
