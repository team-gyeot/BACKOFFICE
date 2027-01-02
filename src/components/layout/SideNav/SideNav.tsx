import { NavLink } from 'react-router'
import gyeoti from '@/assets/brand/gyeoti.png'
import assignmentActiveIcon from '@/assets/nav/assignment.svg'
import assignmentMutedIcon from '@/assets/nav/assignment-muted.svg'
import summaryActiveIcon from '@/assets/nav/summary-active.svg'
import summaryMutedIcon from '@/assets/nav/summary.svg'
import youthActiveIcon from '@/assets/nav/youth-active.svg'
import youthMutedIcon from '@/assets/nav/youth.svg'
import { APP_NAME, ROUTES, previewRoutes } from '@/constants'
import { useAuthStore } from '@/stores/authStore'
import {
  avatarStyle,
  brandLogoStyle,
  brandNameStyle,
  brandStyle,
  iconStyle,
  itemActiveStyle,
  itemStyle,
  navStyle,
  profileMetaStyle,
  profileNameStyle,
  profileStyle,
  profileTextStyle,
  previewStyle,
  sidebarStyle,
} from './SideNav.css.ts'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  {
    to: ROUTES.assignments,
    label: '과제 내기',
    activeIcon: assignmentActiveIcon,
    mutedIcon: assignmentMutedIcon,
  },
  {
    to: ROUTES.summary,
    label: '수업 전 요약',
    activeIcon: summaryActiveIcon,
    mutedIcon: summaryMutedIcon,
  },
  {
    to: ROUTES.youth,
    label: '담당 청년',
    activeIcon: youthActiveIcon,
    mutedIcon: youthMutedIcon,
  },
] as const

export function SideNav() {
  const session = useAuthStore((state) => state.session)
  const isPreview = useAuthStore((state) => state.isPreview)
  const name = session?.name ?? '김OO'
  const role = session?.role ?? '재정메이트'
  const initial = name.slice(0, 1)

  return (
    <aside className={sidebarStyle}>
      <div className={brandStyle}>
        <img src={gyeoti} alt="" width={34} height={34} className={brandLogoStyle} />
        <p className={brandNameStyle}>{APP_NAME}</p>
      </div>
      <nav className={navStyle} aria-label="백오피스 메뉴">
        {NAV_ITEMS.map((item) =>
          isPreview && !previewRoutes.includes(item.to) ? (
            <span key={item.to} className={itemStyle} aria-disabled="true">
              <img src={item.mutedIcon} alt="" width={19} height={19} className={iconStyle} />
              {item.label}
            </span>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cn(itemStyle, isActive && itemActiveStyle)}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive ? item.activeIcon : item.mutedIcon}
                    alt=""
                    width={19}
                    height={19}
                    className={iconStyle}
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          ),
        )}
      </nav>
      {isPreview && (
        <p className={previewStyle}>개발용 미리보기 · 새로고침하면 변경 내용이 사라져요.</p>
      )}
      <div className={profileStyle}>
        <span className={avatarStyle} aria-hidden="true">
          {initial}
        </span>
        <div className={profileTextStyle}>
          <p className={profileNameStyle}>{name}</p>
          <p className={profileMetaStyle}>{role}</p>
        </div>
      </div>
    </aside>
  )
}
