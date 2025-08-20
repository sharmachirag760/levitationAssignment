import { Router } from 'express'
import auth from '../middleware/auth'
import { requireRole } from '../middleware/roles'

const r = Router()
r.use(auth, requireRole('admin'))
r.get('/ping', (_req, res) => res.json({ ok: true, scope: 'admin' }))
export default r
