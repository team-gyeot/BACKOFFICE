import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useYouthStore } from '@/stores/youthStore'
import { renderWithProviders } from '@/test/test-utils'
import { AssignmentsPage } from '@/pages/assignments/AssignmentsPage'
import { YouthPage } from './YouthPage'

const button = (name: string) => screen.getByRole('button', { name })
const dialog = () => screen.getByRole('dialog')
const row = (name: string) => screen.getByRole('row', { name: new RegExp(name) })

async function issueInvite(user: ReturnType<typeof userEvent.setup>) {
  await user.click(button('+ 청년 추가'))
  await user.type(screen.getByLabelText('구분용 이름'), '목요일 A')
  await user.click(button('링크 만들기'))
}

describe('담당 청년', () => {
  beforeAll(() => {
    // jsdom은 네이티브 모달의 열기와 닫기를 구현하지 않는다.
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true
    }
    HTMLDialogElement.prototype.close = function () {
      this.open = false
    }
  })

  afterAll(() => {
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
  })

  beforeEach(() => useYouthStore.getState().reset())

  it('공백 이름을 거부하고 발급 전 취소와 Esc는 명단을 바꾸지 않는다', async () => {
    const user = userEvent.setup()
    render(<YouthPage />)
    await user.click(button('+ 청년 추가'))
    const alias = screen.getByLabelText('구분용 이름')
    await user.type(alias, '   ')
    await user.click(button('링크 만들기'))
    expect(alias).toHaveAccessibleDescription('구분용 이름을 입력해 주세요.')
    expect(alias).toHaveFocus()
    await user.click(button('취소'))
    await user.click(button('+ 청년 추가'))
    fireEvent(dialog(), new Event('cancel', { cancelable: true }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(useYouthStore.getState().members).toHaveLength(5)
  })

  it('복사 실패 후 같은 링크로 재시도하고 완료하면 두 명단에 대기자를 한 번만 추가한다', async () => {
    const user = userEvent.setup()
    const copy = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error())
    const page = render(<YouthPage />)
    await issueInvite(user)
    await user.click(button('복사'))
    expect(await screen.findByRole('alert')).toHaveTextContent('다시 시도')
    await user.click(button('복사'))
    expect(copy).toHaveBeenCalledTimes(2)
    expect(copy.mock.calls[0][0]).toMatch(/^https:\/\/preview\.invalid\/join\//)
    expect(copy.mock.calls[1]).toEqual(copy.mock.calls[0])
    expect(useYouthStore.getState().members).toHaveLength(5)
    await user.click(button('완료'))
    expect(row('목요일 A')).toHaveTextContent('참여 전')
    expect(useYouthStore.getState().members).toHaveLength(6)
    page.unmount()
    renderWithProviders(<AssignmentsPage />)
    expect(screen.getByText('구분 목요일 A')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: '받는 청년' })).toHaveDisplayValue('전체 (4명)')
  })

  it('발급 후 Esc 확인을 거쳐 닫으며 배경 클릭은 무시한다', async () => {
    const user = userEvent.setup()
    render(<YouthPage />)
    await issueInvite(user)
    fireEvent.click(dialog())
    expect(button('완료')).toBeInTheDocument()
    fireEvent(dialog(), new Event('cancel', { cancelable: true }))
    await user.click(button('계속 보기'))
    expect(button('복사')).toBeInTheDocument()
    fireEvent(dialog(), new Event('cancel', { cancelable: true }))
    await user.click(button('완료하고 닫기'))
    expect(useYouthStore.getState().members).toHaveLength(6)
  })

  it('대기자 링크를 교체하고 다시 연결은 선택한 청년의 복구 링크만 복사한다', async () => {
    const user = userEvent.setup()
    const copy = vi.spyOn(navigator.clipboard, 'writeText')
    render(<YouthPage />)
    await user.click(button('ㅂㅅ 링크 다시 보내기'))
    await user.click(button('링크 만들기'))
    const pending = useYouthStore.getState().members.find((member) => member.status === '초대 대기')
    expect(pending?.link).not.toContain('sample')
    expect(copy).toHaveBeenCalledWith(pending?.link)
    await user.click(button('완료'))
    await user.click(button('바다 다시 연결'))
    expect(dialog()).toHaveTextContent('바다 님을 다시 연결할까요?')
    await user.click(button('링크 복사'))
    expect(copy).toHaveBeenLastCalledWith(expect.stringContaining('/recover/'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(useYouthStore.getState().members).toHaveLength(5)
  })

  it('기준일 이전 수업일은 거부하고 저장과 취소를 구분한다', async () => {
    const user = userEvent.setup()
    render(<YouthPage />)
    await user.click(button('하늘 다음 수업일 변경'))
    const date = screen.getByLabelText('다음 수업일')
    fireEvent.change(date, { target: { value: '2026-12-14' } })
    await user.click(button('저장'))
    expect(date).toHaveAttribute('aria-invalid', 'true')
    fireEvent.change(date, { target: { value: '2026-12-15' } })
    await user.click(button('저장'))
    expect(row('하늘')).toHaveTextContent('12월 15일')
    await user.click(button('하늘 다음 수업일 변경'))
    fireEvent.change(screen.getByLabelText('다음 수업일'), { target: { value: '2026-12-20' } })
    await user.click(button('취소'))
    expect(row('하늘')).toHaveTextContent('12월 15일')
  })

  it('참여 중지 확인 후 기록을 숨기고 과제 수신자 수를 줄인다', async () => {
    const user = userEvent.setup()
    const page = render(<YouthPage />)
    await user.click(button('하늘 참여 중지'))
    await user.click(button('취소'))
    expect(row('하늘')).toHaveTextContent('13일')
    await user.click(button('하늘 참여 중지'))
    await user.click(within(dialog()).getByRole('button', { name: '참여 중지' }))
    expect(row('하늘')).toHaveTextContent('참여 중지')
    expect(row('하늘')).toHaveFocus()
    expect(row('하늘')).not.toHaveTextContent(/13일|오늘|12월/)
    expect(within(row('하늘')).queryByRole('button')).not.toBeInTheDocument()
    page.unmount()
    renderWithProviders(<AssignmentsPage />)
    expect(screen.getByRole('combobox', { name: '받는 청년' })).toHaveDisplayValue('전체 (3명)')
  })

  it('빈 명단에서 추가할 수 있고 과제 제출은 비활성화한다', () => {
    useYouthStore.setState({ members: [] })
    const page = render(<YouthPage />)
    expect(screen.getByText('아직 초대한 청년이 없어요')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: '+ 청년 추가' })).toHaveLength(2)
    page.unmount()
    renderWithProviders(<AssignmentsPage />)
    expect(button('과제 내기')).toBeDisabled()
  })
})
