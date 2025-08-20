import { Response, NextFunction } from 'express'
import { AuthReq } from './auth'

export function requireRole(role: 'admin' | 'user') {
  return (req: AuthReq, res: Response, next: NextFunction) => {
    // role injected by auth controller (decoded token)
    // @ts-ignore
    const userRole = req.user?.role || 'user'
    if (role === 'user') return next()
    if (userRole !== role) return res.status(403).json({ message: 'Forbidden' })
    next()
  }
}
