import { descriptionStyle, pageStyle, titleStyle } from '@/pages/PlaceholderPage.css.ts'

export function SummaryPage() {
  return (
    <section className={pageStyle}>
      <h1 className={titleStyle}>수업 전 요약</h1>
      <p className={descriptionStyle}>이번 주 수업 전에 볼 내용 · 청년이 동의한 요약만 보여요</p>
    </section>
  )
}
