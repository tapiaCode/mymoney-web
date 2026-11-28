/**
 * Mirrors backend/src/lib/loanEngine.js math:
 * - total = capital * (1 + interestPercent / 100)
 * - rounded installment split with cent remainder on last installment
 * - endDate respects skipSundays for DAILY modality
 */
export function calculateLoanPlan({
  principal = 2000,
  interestPercent = 20,
  installmentsCount = 24,
  modality = 'DAILY',
  skipSundays = true,
  startDate = new Date(),
}) {
  const p = Math.max(1, Number(principal) || 0)
  const rate = Math.max(0, Number(interestPercent) || 0)
  const count = Math.max(1, Math.round(Number(installmentsCount) || 1))

  const totalCents = Math.round(p * (1 + rate / 100) * 100)
  const baseInstallmentCents = Math.floor(totalCents / count)
  const remainderCents = totalCents - baseInstallmentCents * count
  const lastInstallmentCents = baseInstallmentCents + remainderCents

  const totalAmount = totalCents / 100
  const interestTotal = Math.max(0, totalAmount - p)
  const installmentAmount = baseInstallmentCents / 100
  const lastInstallmentAmount = lastInstallmentCents / 100

  const cursor = new Date(startDate)
  cursor.setHours(12, 0, 0, 0)

  let dueDates = 0
  if (modality === 'DAILY') {
    while (dueDates < count) {
      cursor.setDate(cursor.getDate() + 1)
      if (skipSundays && cursor.getDay() === 0) continue
      dueDates++
    }
  } else if (modality === 'WEEKLY') {
    cursor.setDate(cursor.getDate() + count * 7)
  } else if (modality === 'BIWEEKLY') {
    cursor.setDate(cursor.getDate() + count * 15)
  } else if (modality === 'MONTHLY') {
    cursor.setMonth(cursor.getMonth() + count)
  }

  return {
    principal: p,
    totalAmount,
    interestTotal,
    installmentAmount,
    lastInstallmentAmount,
    hasRemainder: remainderCents !== 0,
    installmentsCount: count,
    endDate: cursor,
  }
}

export function formatShortDate(date) {
  return new Intl.DateTimeFormat('es-BO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
