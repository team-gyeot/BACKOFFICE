import { useState } from 'react'
import { Link } from 'react-router'
import dotActive from '@/assets/icons/dot-active.svg'
import dotPending from '@/assets/icons/dot-pending.svg'
import pencilIcon from '@/assets/icons/pencil.svg'
import searchIcon from '@/assets/icons/search.svg'
import sendIcon from '@/assets/icons/send.svg'
import targetIcon from '@/assets/icons/target.svg'
import { Button } from '@/components/ui/Button/Button'
import { Checkbox } from '@/components/ui/Checkbox/Checkbox'
import { ROUTES } from '@/constants'
import {
  actionRowStyle,
  assignmentBodyStyle,
  assignmentCardActiveStyle,
  assignmentCardStyle,
  assignmentDescStyle,
  assignmentIconStyle,
  assignmentListStyle,
  assignmentTitleStyle,
  avatarStyle,
  cardStyle,
  cardTitleStyle,
  fieldLabelStyle,
  footerNoteStyle,
  headerMetaStyle,
  headerRowStyle,
  headerStyle,
  inviteBoxStyle,
  inviteHintStyle,
  inviteLinkStyle,
  layoutStyle,
  leftColumnStyle,
  listHeaderStyle,
  listMetaStyle,
  memberItemStyle,
  memberNameStyle,
  memberStatusPendingStyle,
  memberStatusStyle,
  messageBoxStyle,
  pageStyle,
  rightColumnStyle,
  sectionTitleStyle,
  selectStyle,
  statusDotStyle,
  subtitleStyle,
  titleStyle,
} from './AssignmentsPage.css.ts'
import { cn } from '@/utils/cn'

const MEMBERS = [
  { name: '하늘', initial: '하', status: '참여 중' },
  { name: '바다', initial: '바', status: '참여 중' },
  { name: '나무', initial: '나', status: '참여 중' },
  { name: '구름', initial: '구', status: '참여 중' },
  { name: '별', initial: '별', status: '초대 대기' },
] as const

const ASSIGNMENTS = [
  {
    id: 'record',
    title: '한 달 기록하기',
    description: '하루 1분, 분류별 금액만 적어요. 생활 규모를 함께 파악하는 과제예요.',
    icon: pencilIcon,
  },
  {
    id: 'fixed',
    title: '고정비 찾기',
    description: '월세 말고 매달 나가는 돈(공과금·난방비·통신비)을 찾아 적어요.',
    icon: searchIcon,
  },
  {
    id: 'goal',
    title: '줄일 항목 하나 정하기',
    description: '요약을 보고 줄일 항목과 목표 금액을 청년이 직접 정해요.',
    icon: targetIcon,
  },
] as const

export function AssignmentsPage() {
  const [selected, setSelected] = useState<string[]>(['record'])
  const [message, setMessage] = useState(
    '이번 달은 가볍게 금액만 적어 봐요. 다음 수업에서 같이 볼게요.',
  )

  function toggleAssignment(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <section className={pageStyle}>
      <header className={headerStyle}>
        <div className={headerRowStyle}>
          <h1 className={titleStyle}>과제 내기</h1>
          <p className={headerMetaStyle}>시범 운영 · 담당 청년 5명</p>
        </div>
        <p className={subtitleStyle}>이번 수업에서 청년에게 낼 과제를 골라 보내요</p>
      </header>

      <div className={layoutStyle}>
        <div className={leftColumnStyle}>
          <article className={cardStyle}>
            <h2 className={cardTitleStyle}>청년 초대</h2>
            <Link to={ROUTES.youth} className={inviteBoxStyle}>
              <span>청년마다 링크가 달라요</span>
              <span className={inviteLinkStyle}>추가하기 →</span>
            </Link>
            <p className={inviteHintStyle}>담당 청년에서 구분용 이름을 넣고 링크를 만들어요</p>
          </article>

          <article className={cardStyle}>
            <div className={listHeaderStyle}>
              <h2 className={cardTitleStyle}>청년</h2>
              <p className={listMetaStyle}>4명 참여 중</p>
            </div>
            <ul>
              {MEMBERS.map((member) => {
                const pending = member.status === '초대 대기'
                return (
                  <li key={member.name} className={memberItemStyle}>
                    <span className={avatarStyle}>{member.initial}</span>
                    <span className={memberNameStyle}>{member.name}</span>
                    <img
                      src={pending ? dotPending : dotActive}
                      alt=""
                      width={6}
                      height={6}
                      className={statusDotStyle}
                    />
                    <span className={pending ? memberStatusPendingStyle : memberStatusStyle}>
                      {member.status}
                    </span>
                  </li>
                )
              })}
            </ul>
          </article>
        </div>

        <div className={rightColumnStyle}>
          <h2 className={sectionTitleStyle}>이번에 낼 과제</h2>
          <div className={assignmentListStyle}>
            {ASSIGNMENTS.map((assignment) => {
              const checked = selected.includes(assignment.id)
              return (
                <div
                  key={assignment.id}
                  className={cn(assignmentCardStyle, checked && assignmentCardActiveStyle)}
                >
                  <img
                    src={assignment.icon}
                    alt=""
                    width={26}
                    height={26}
                    className={assignmentIconStyle}
                  />
                  <span className={assignmentBodyStyle}>
                    <span className={assignmentTitleStyle}>{assignment.title}</span>
                    <span className={assignmentDescStyle}>{assignment.description}</span>
                  </span>
                  <Checkbox
                    checked={checked}
                    onChange={() => toggleAssignment(assignment.id)}
                    aria-label={assignment.title}
                  />
                </div>
              )
            })}
          </div>

          <article className={cardStyle}>
            <p className={fieldLabelStyle}>청년에게 한마디 (선택)</p>
            <textarea
              className={messageBoxStyle}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </article>

          <article className={cardStyle}>
            <div className={actionRowStyle}>
              <label>
                <span className={fieldLabelStyle}>받는 청년</span>
                <select className={selectStyle} defaultValue="all" aria-label="받는 청년">
                  <option value="all">전체 (5명)</option>
                </select>
              </label>
              <label>
                <span className={fieldLabelStyle}>기간</span>
                <select className={selectStyle} defaultValue="month" aria-label="기간">
                  <option value="month">한 달 (4주)</option>
                </select>
              </label>
              <Button variant="primary" size="md">
                <img src={sendIcon} alt="" width={17} height={17} />
                과제 내기
              </Button>
            </div>
          </article>
          <p className={footerNoteStyle}>
            청년 홈에 미션 카드로 보여요. 수업 이틀 전 알림은 알림을 허용한 청년에게 가요.
          </p>
        </div>
      </div>
    </section>
  )
}
