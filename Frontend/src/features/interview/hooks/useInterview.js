import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"
import { useAuth } from "../../auth/hooks/useAuth"

const DEMO_REPORT = {
    _id: "demo-report-1",
    title: "Full-Stack Software Engineer (MERN + GenAI)",
    matchScore: 86,
    createdAt: new Date().toISOString(),
    technicalQuestions: [
        {
            question: "How does JWT authentication with HTTP-only cookies and token blacklisting work in Express?",
            intention: "Tests understanding of stateless auth, XSS protection, and secure logout invalidation.",
            answer: "Store the signed JWT inside an httpOnly, SameSite cookie so client JS cannot read it. On logout, store the token in a MongoDB blacklist collection with a TTL index matching the token expiry so auth middleware rejects revoked tokens."
        },
        {
            question: "How do you guarantee structured JSON responses from the Google Gemini API?",
            intention: "Evaluates reliability patterns when integrating LLMs into production APIs.",
            answer: "Define a strict Zod schema, convert it using zod-to-json-schema, pass it as responseSchema with responseMimeType: 'application/json', and validate the parsed output before saving to MongoDB."
        }
    ],
    behavioralQuestions: [
        {
            question: "Tell me about a challenging full-stack feature you built and debugged end-to-end.",
            intention: "Assesses ownership, debugging process, and architectural clarity.",
            answer: "Use the STAR method focusing on CarePoint's Razorpay payment verification or PrepAI's PDF parsing pipeline—explain the problem, the middleware/API design, and how you tested edge cases."
        }
    ],
    skillGaps: [
        { skill: "System Design & Caching (Redis)", severity: "medium" },
        { skill: "Automated Integration Testing (Jest / Supertest)", severity: "low" }
    ],
    preparationPlan: [
        { day: 1, focus: "DSA & Java Core", tasks: ["Revise Arrays, HashMaps, Trees, and OOP principles", "Solve 4 medium LeetCode problems"] },
        { day: 2, focus: "MERN & Database Internals", tasks: ["Review Express middleware, JWT flow, and MongoDB indexing", "Practice SQL joins and normalization"] },
        { day: 3, focus: "Mock Interviews & Projects", tasks: ["Walk through CarePoint and PrepAI architectures end-to-end", "Practice behavioral STAR answers"] }
    ]
}

export const useInterview = () => {
    const context = useContext(InterviewContext)
    const { interviewId } = useParams()
    const { user } = useAuth()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        if (user?.isDemo) {
            const customDemo = {
                ...DEMO_REPORT,
                _id: "demo-report-1",
                title: jobDescription.slice(0, 48).trim() || DEMO_REPORT.title,
                createdAt: new Date().toISOString()
            }
            setReport(customDemo)
            setReports([customDemo])
            return customDemo
        }

        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response?.interviewReport || null)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }

        return response?.interviewReport || null
    }

    const getReportById = async (id) => {
        if (user?.isDemo || id === "demo-report-1") {
            setReport(DEMO_REPORT)
            return DEMO_REPORT
        }

        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(id)
            setReport(response?.interviewReport || null)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
        return response?.interviewReport || null
    }

    const getReports = async () => {
        if (user?.isDemo) {
            setReports([DEMO_REPORT])
            return [DEMO_REPORT]
        }

        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response?.interviewReports || [])
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }

        return response?.interviewReports || []
    }

    const getResumePdf = async (interviewReportId) => {
        if (user?.isDemo) {
            alert("Demo Mode: Connect MONGO_URI and GOOGLE_GENAI_API_KEY in Backend/.env to export live AI-generated PDFs.")
            return
        }

        setLoading(true)
        try {
            const response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [interviewId, user?.isDemo])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }
}
