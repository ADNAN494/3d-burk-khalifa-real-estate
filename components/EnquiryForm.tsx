'use client'

import { useState } from 'react'

export default function EnquiryForm({ unitNumber }: { unitNumber: string }) {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="enquiry">
        <div className="enquiry__done">
          Thank you. A private client advisor will be in touch about residence № {unitNumber}.
        </div>
      </div>
    )
  }

  return (
    <form
      className="enquiry"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <h3 className="enquiry__title">Register your interest</h3>
      <div className="enquiry__row">
        <label className="enquiry__field">
          <input type="text" name="name" placeholder="Full name" required />
        </label>
        <label className="enquiry__field">
          <input type="tel" name="phone" placeholder="Phone" />
        </label>
      </div>
      <label className="enquiry__field">
        <input type="email" name="email" placeholder="Email address" required />
      </label>
      <label className="enquiry__field">
        <textarea
          name="message"
          rows={3}
          defaultValue={`I would like more information about residence № ${unitNumber}.`}
        />
      </label>
      <button type="submit" className="enquiry__submit">
        Submit enquiry
      </button>
    </form>
  )
}
