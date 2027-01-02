import dotActive from '@/assets/icons/dot-active.svg'
import dotPending from '@/assets/icons/dot-pending.svg'
import type { Youth } from '@/stores/youthStore'
import { avatar, identity, alias, active, inactive } from './YouthIdentity.css.ts'

export function YouthIdentity({ member }: { member: Youth }) {
  const nickname = member.status === '초대 대기' ? undefined : member.nickname
  return (
    <span className={identity}>
      <span className={avatar} aria-hidden="true">
        {nickname?.[0] ?? '–'}
      </span>
      <span>
        {nickname ?? '참여 전'}
        <span className={alias}>구분 {member.alias}</span>
      </span>
    </span>
  )
}

export function YouthStatus({ status }: { status: Youth['status'] }) {
  const participating = status === '참여 중'
  return (
    <span className={participating ? active : inactive}>
      <img src={participating ? dotActive : dotPending} alt="" width={6} height={6} />
      {status}
    </span>
  )
}
