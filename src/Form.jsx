"use client"
import { useState } from "react"

export default function HypervisionForm() {
  const [formData, setFormData] = useState({
    name: "",
    sapid: "",
    yr: "",
    batchno: "",
    why: "",
    preference: "",
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [toastType, setToastType] = useState("success")

  const showToastMessage = (message, type = "success") => {
    setToastMessage(message)
    setToastType(type)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 4000)
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.sapid.trim()) newErrors.sapid = "SAP ID is required"
    if (!formData.yr.trim()) newErrors.yr = "Year is required"
    if (!formData.batchno.trim()) newErrors.batchno = "Batch No is required"
    if (!formData.why.trim()) newErrors.why = "Please tell us why you want to join"
    if (!formData.preference) newErrors.preference = "Please select a team preference"

    if (formData.sapid && !/^\d+$/.test(formData.sapid)) {
      newErrors.sapid = "SAP ID should contain only numbers"
    }
    if (formData.yr && (isNaN(Number(formData.yr)) || Number(formData.yr) < 1 || Number(formData.yr) > 4)) {
      newErrors.yr = "Please enter a valid year (1-4)"
    }
    if (formData.name && formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters long"
    }
    if (formData.why && formData.why.length < 20) {
      newErrors.why = "Please provide at least 20 characters explaining your motivation"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      
      await new Promise((resolve) => setTimeout(resolve, 1500))

      showToastMessage("Application Submitted! Thank you for your interest in Hypervision. We'll get back to you soon.")

        
      setFormData({
        name: "",
        sapid: "",
        yr: "",
        batchno: "",
        why: "",
        preference: "",
      })
      setErrors({})
    } catch (error) {
      showToastMessage("Submission Failed. Please try again later.", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const teams = [
    { value: "social-media", label: "Social Media" },
    { value: "technical", label: "Technical Team" },
    { value: "editorial", label: "Editorial" },
    { value: "design", label: "Design Team" },
    { value: "events", label: "Events Team" },
    { value: "operations", label: "Operations" },
    { value: "public-relations", label: "Public Relations" },
  ]

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center relative">
      {isSubmitting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mb-6" />
          <span className="text-blue-200 text-lg font-semibold animate-pulse">Submitting your application...</span>
        </div>
      )}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 sm:w-36 sm:h-36 lg:w-48 lg:h-48 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-3/4 left-1/2 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-indigo-500/20 rounded-full blur-2xl animate-pulse delay-2000" />
      </div>

  <div className="flex-1 min-h-0 min-w-0 bg-slate-800/50 border border-slate-700 backdrop-blur-xl shadow-2xl rounded-none sm:rounded-2xl flex flex-col lg:flex-row overflow-y-auto max-w-3xl w-full mx-auto py-6 sm:py-10">
  <div className="flex-1 flex flex-col justify-center min-w-0 max-w-full">
          <div className="text-center space-y-3 sm:space-y-4 p-4 sm:p-6 lg:p-8">
            <div className="flex justify-center items-center mb-2">
              <img
                src="/images/hypervision.png"
                alt="Hypervision Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-contain drop-shadow-xl rounded-xl border border-blue-700 bg-slate-900/40"
                style={{ width: '4rem', height: '4rem', maxWidth: '100%', maxHeight: '6rem' }}
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-200 text-balance">
                Join Hypervision
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-1 sm:mt-2">Hypervision Recruitment 2025</p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 lg:p-8 pt-0">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-slate-200 font-medium flex items-center gap-2 text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base"
                  placeholder="Enter your full name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  autoComplete="name"
                />
                {errors.name && (
                  <p id="name-error" className="text-red-400 text-xs sm:text-sm flex items-center gap-1" role="alert">
                    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="sapid"
                  className="text-slate-200 font-medium flex items-center gap-2 text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  SAP ID
                </label>
                <input
                  id="sapid"
                  type="text"
                  value={formData.sapid}
                  onChange={(e) => handleInputChange("sapid", e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base"
                  placeholder="Enter your SAP ID"
                  aria-invalid={!!errors.sapid}
                  aria-describedby={errors.sapid ? "sapid-error" : undefined}
                  autoComplete="username"
                />
                {errors.sapid && (
                  <p id="sapid-error" className="text-red-400 text-xs sm:text-sm flex items-center gap-1" role="alert">
                    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.sapid}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <label
                    htmlFor="yr"
                    className="text-slate-200 font-medium flex items-center gap-2 text-sm sm:text-base"
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Year
                  </label>
                  <input
                    id="yr"
                    type="text"
                    value={formData.yr}
                    onChange={(e) => handleInputChange("yr", e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base"
                    placeholder="e.g., 2"
                    aria-invalid={!!errors.yr}
                    aria-describedby={errors.yr ? "yr-error" : undefined}
                  />
                  {errors.yr && (
                    <p id="yr-error" className="text-red-400 text-xs sm:text-sm flex items-center gap-1" role="alert">
                      <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.yr}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="batchno"
                    className="text-slate-200 font-medium flex items-center gap-2 text-sm sm:text-base"
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                      />
                    </svg>
                    Batch No
                  </label>
                  <input
                    id="batchno"
                    type="text"
                    value={formData.batchno}
                    onChange={(e) => handleInputChange("batchno", e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter batch number"
                    aria-invalid={!!errors.batchno}
                    aria-describedby={errors.batchno ? "batchno-error" : undefined}
                  />
                  {errors.batchno && (
                    <p
                      id="batchno-error"
                      className="text-red-400 text-xs sm:text-sm flex items-center gap-1"
                      role="alert"
                    >
                      <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.batchno}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="why"
                  className="text-slate-200 font-medium flex items-center gap-2 text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  Why do you want to join Hypervision?
                </label>
                <div className="relative">
                  <textarea
                    id="why"
                    value={formData.why}
                    onChange={(e) => handleInputChange("why", e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 min-h-[100px] sm:min-h-[120px] resize-y rounded-lg outline-none transition-all duration-200 text-sm sm:text-base"
                    placeholder="Tell us about your motivation and what you can bring to the team..."
                    aria-invalid={!!errors.why}
                    aria-describedby={errors.why ? "why-error" : undefined}
                    maxLength={500}
                  />
                  <div className="absolute bottom-2 right-2 text-xs text-slate-400">{formData.why.length}/500</div>
                </div>
                {errors.why && (
                  <p id="why-error" className="text-red-400 text-xs sm:text-sm flex items-center gap-1" role="alert">
                    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.why}
                  </p>
                )}
              </div>

         
              <div className="space-y-2">
                <label
                  htmlFor="preference"
                  className="text-slate-200 font-medium flex items-center gap-2 text-sm sm:text-base"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                  Team Preference
                </label>
                <select
                  id="preference"
                  value={formData.preference}
                  onChange={(e) => handleInputChange("preference", e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-700/50 border border-slate-600 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg outline-none transition-all duration-200 text-sm sm:text-base"
                  aria-invalid={!!errors.preference}
                >
                  <option value="" className="bg-slate-800">
                    Select your preferred team
                  </option>
                  {teams.map((team) => (
                    <option key={team.value} value={team.value} className="bg-slate-800">
                      {team.label}
                    </option>
                  ))}
                </select>
                {errors.preference && (
                  <p className="text-red-400 text-xs sm:text-sm flex items-center gap-1" role="alert">
                    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errors.preference}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold py-3 sm:py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting Application...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                    Submit Application
                  </div>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {showToast && (
        <div
          className={`fixed top-4 right-4 left-4 sm:left-auto sm:w-96 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 transform ${
            showToast ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          } ${toastType === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"}`}
          role="alert"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              {toastType === "success" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7l-4-4-4 4zm0 0v-8"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <span className="text-sm font-medium block text-pretty">{toastMessage}</span>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="flex-shrink-0 text-white/80 hover:text-white transition-colors"
              aria-label="Close notification"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
