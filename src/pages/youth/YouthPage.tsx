import { useLayoutEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { YouthIdentity, YouthStatus } from '@/features/youth/YouthIdentity'
import { useYouthStore, type Youth } from '@/stores/youthStore'
import { descriptionStyle, titleStyle } from '@/pages/PlaceholderPage.css.ts'
import { YouthDialog, type YouthAction } from './YouthDialog'
import * as styles from './YouthPage.css.ts'

function YouthMetrics({ members }: { members: Youth[] }) {
  const count = (status: Youth['status']) =>
    members.filter((member) => member.status === status).length
  const metrics = [
    ['초대한 청년', members.length, '링크를 보낸 인원'],
    ['참여 중', count('참여 중'), '닉네임 등록 완료'],
    ['초대 대기', count('초대 대기'), '링크만 보낸 상태'],
    ['참여 중지', count('참여 중지'), '기록 비공개 처리'],
  ] as const

  return (
    <dl className={styles.metrics}>
      {metrics.map(([label, value, description]) => (
        <div className={styles.metric} key={label}>
          <dt>{label}</dt>
          <dd className={styles.metricValue}>
            <strong className={styles.count}>{value}</strong>명
          </dd>
          <dd className={styles.metricValue}>
            <span className={styles.hint}>{description}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function YouthRow({ member, open }: { member: Youth; open: (action: YouthAction) => void }) {
  const active = member.status === '참여 중' ? member : null
  const row = useRef<HTMLTableRowElement>(null)
  const previousStatus = useRef(member.status)

  useLayoutEffect(() => {
    if (previousStatus.current === '참여 중' && member.status === '참여 중지') {
      row.current?.focus()
    }
    previousStatus.current = member.status
  }, [member.status])

  return (
    <tr ref={row} tabIndex={-1}>
      <th scope="row" className={styles.cell}>
        <YouthIdentity member={member} />
      </th>
      <td className={styles.cell}>
        <YouthStatus status={member.status} />
      </td>
      <td className={styles.cell}>{active?.startedAt ?? '—'}</td>
      <td className={styles.cell}>{active ? `${active.recordedDays}일` : '—'}</td>
      <td className={styles.cell}>
        <span className={active?.lastRecord === '4일 전' ? styles.stale : undefined}>
          {active?.lastRecord ?? '—'}
        </span>
      </td>
      <td className={styles.cell}>
        {active ? (
          <button
            type="button"
            className={styles.date}
            aria-label={`${active.nickname} 다음 수업일 변경`}
            onClick={() => open({ kind: 'lesson', member: active })}
          >
            {new Date(active.nextLesson).toLocaleDateString('ko-KR', {
              month: 'long',
              day: 'numeric',
              timeZone: 'UTC',
            })}
          </button>
        ) : (
          '—'
        )}
      </td>
      <td className={styles.cell}>
        {active && (
          <div className={styles.actions}>
            <Button
              variant="outline"
              size="sm"
              aria-label={`${active.nickname} 참여 중지`}
              onClick={() => open({ kind: 'stop', member: active })}
            >
              참여 중지
            </Button>
            <Button
              variant="outline"
              size="sm"
              aria-label={`${active.nickname} 다시 연결`}
              onClick={() => open({ kind: 'recover', member: active })}
            >
              다시 연결
            </Button>
          </div>
        )}
        {member.status === '초대 대기' && (
          <Button
            variant="outline"
            size="sm"
            aria-label={`${member.alias} 링크 다시 보내기`}
            onClick={() => open({ kind: 'resend', member })}
          >
            링크 다시 보내기
          </Button>
        )}
        {member.status === '참여 중지' && '—'}
      </td>
    </tr>
  )
}

export function YouthPage() {
  const members = useYouthStore((state) => state.members)
  const [action, setAction] = useState<YouthAction | null>(null)
  const addButton = (
    <Button size="sm" variant="outline" onClick={() => setAction({ kind: 'add' })}>
      + 청년 추가
    </Button>
  )

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={titleStyle}>담당 청년</h1>
          <p className={descriptionStyle}>
            초대 상태와 참여 현황을 관리해요 · 청년이 동의한 범위만 보여요
          </p>
        </div>
        {addButton}
      </header>
      <YouthMetrics members={members} />
      <div className={styles.list}>
        {members.length === 0 ? (
          <div className={styles.empty}>
            <p>아직 초대한 청년이 없어요</p>
            {addButton}
          </div>
        ) : (
          <table className={styles.table} aria-label="담당 청년 명단">
            <thead>
              <tr>
                <th scope="col" className={styles.personColumn}>
                  청년
                </th>
                {['상태', '참여 시작', '기록한 날', '마지막 기록', '다음 수업일'].map((label) => (
                  <th scope="col" key={label} className={styles.column}>
                    {label}
                  </th>
                ))}
                <th scope="col" className={styles.actionColumn}>
                  관리
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <YouthRow key={member.id} member={member} open={setAction} />
              ))}
            </tbody>
          </table>
        )}
      </div>
      <aside className={styles.note}>
        <h2 className={styles.noteTitle}>참여 중지와 기록 처리</h2>
        <p>
          참여를 중지하면 기록이 바로 재정메이트 화면에서 사라져요. 삭제를 원하면 팀 곁이 바로
          지우고, 나머지는 시범 종료 후 30일 이내에 지워요.
        </p>
      </aside>
      {action && <YouthDialog action={action} onClose={() => setAction(null)} />}
    </section>
  )
}
