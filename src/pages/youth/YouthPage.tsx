import { descriptionStyle, pageStyle, titleStyle } from '@/pages/PlaceholderPage.css.ts'

export function YouthPage() {
  return (
    <section className={pageStyle}>
      <h1 className={titleStyle}>담당 청년</h1>
      <p className={descriptionStyle}>
        초대 상태와 참여 현황을 관리해요 · 청년이 동의한 범위만 보여요
      </p>
    </section>
  )
}
