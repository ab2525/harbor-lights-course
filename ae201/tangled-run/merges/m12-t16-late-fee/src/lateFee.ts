export const LATE_FEE = 15

export const lateFee = (enteredAt: string, deadline: string) => (enteredAt > deadline ? LATE_FEE : 0)
