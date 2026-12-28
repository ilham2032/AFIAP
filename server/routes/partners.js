import express from 'express'
import db from '../db.js'
import { sendPartnerApplicationEmail } from '../lib/partnerEmail.js'

const router = express.Router()

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const normalizeText = (value) => value.trim().replace(/\s+/g, ' ')
const normalizeMultilineText = (value) =>
  value
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.trim().replace(/[ \t]+/g, ' '))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

router.post('/apply', async (req, res) => {
  try {
    const name = normalizeText(String(req.body?.name ?? ''))
    const surname = normalizeText(String(req.body?.surname ?? ''))
    const email = normalizeText(String(req.body?.email ?? '')).toLowerCase()
    const companyName = normalizeText(String(req.body?.companyName ?? ''))
    const supportDetails = normalizeMultilineText(String(req.body?.supportDetails ?? ''))

    if (name.length < 2) {
      return res.status(400).json({ message: 'Please enter your name.' })
    }

    if (surname.length < 2) {
      return res.status(400).json({ message: 'Please enter your surname.' })
    }

    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' })
    }

    if (companyName.length < 2) {
      return res.status(400).json({ message: 'Please enter your company name.' })
    }

    if (supportDetails.length < 10) {
      return res.status(400).json({
        message: 'Please describe how your organization can support AFIAP (at least 10 characters).',
      })
    }

    if (supportDetails.length > 2000) {
      return res.status(400).json({ message: 'Please keep your response under 2,000 characters.' })
    }

    const insert = db.prepare(`
      INSERT INTO partner_applications (name, surname, email, company_name, support_details)
      VALUES (?, ?, ?, ?, ?)
    `)

    const result = insert.run(name, surname, email, companyName, supportDetails)
    const emailResult = await sendPartnerApplicationEmail({
      name,
      surname,
      email,
      companyName,
      supportDetails,
    })

    if (!emailResult.emailSent) {
      console.warn(
        '[partners] Application saved (id=%s) but email not sent from server.',
        result.lastInsertRowid,
      )
    }

    return res.status(201).json({
      message: emailResult.emailSent
        ? 'Your partner application has been submitted successfully. Our team will contact you soon.'
        : 'Your partner application has been received. Our team will contact you soon.',
      emailSent: emailResult.emailSent,
    })
  } catch (error) {
    console.error('[partners] Failed to process application:', error)
    return res.status(500).json({ message: 'Unable to submit your application. Please try again later.' })
  }
})

export default router
