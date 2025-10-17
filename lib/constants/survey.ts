import { z } from "zod";

export type SurveyQuestion = {
  id: string;
  prompt: string;
  type: "likert" | "multiple" | "text";
  options?: string[];
  required?: boolean;
};

export const surveyQuestions: SurveyQuestion[] = [
  {
    id: "trust_ai",
    prompt: "I trust AI-powered tools to provide accurate information.",
    type: "likert",
    required: true
  },
  {
    id: "verify_sources",
    prompt: "I verify the sources of information I use in my teaching or learning.",
    type: "likert",
    required: true
  },
  {
    id: "misinfo_frequency",
    prompt: "How often do you encounter misinformation in educational materials?",
    type: "multiple",
    options: ["Daily", "Weekly", "Monthly", "Rarely", "Never"],
    required: true
  },
  {
    id: "ai_detection_confidence",
    prompt: "How confident are you in your ability to identify misinformation with AI assistance?",
    type: "likert",
    required: true
  },
  {
    id: "human_review_value",
    prompt: "Human review improves the accuracy of AI-generated misinformation flags.",
    type: "likert",
    required: true
  },
  {
    id: "tool_usability",
    prompt: "Misinformation detection tools are easy to use.",
    type: "likert"
  },
  {
    id: "training_needed",
    prompt: "I would benefit from additional training on identifying misinformation.",
    type: "likert"
  },
  {
    id: "share_experience",
    prompt: "Describe a time when misinformation affected your learning or teaching.",
    type: "text"
  },
  {
    id: "recent_example",
    prompt: "I have encountered misinformation in the past month within my discipline.",
    type: "likert"
  },
  {
    id: "fact_check_frequency",
    prompt: "How often do you fact-check educational materials before sharing them?",
    type: "multiple",
    options: ["Always", "Often", "Sometimes", "Rarely", "Never"],
    required: true
  },
  {
    id: "ai_alert_trust",
    prompt: "I act on AI-generated misinformation alerts without additional verification.",
    type: "likert"
  },
  {
    id: "student_support",
    prompt: "I feel equipped to support students who report misinformation concerns.",
    type: "likert"
  },
  {
    id: "platforms_used",
    prompt: "Which platforms do you rely on for verifying claims?",
    type: "multiple",
    options: ["Academic databases", "Fact-checking sites", "Colleagues", "Social media", "Other"],
    required: true
  },
  {
    id: "workload_impact",
    prompt: "Misinformation monitoring adds significant workload to my role.",
    type: "likert"
  },
  {
    id: "policy_clarity",
    prompt: "My institution has clear policies for addressing misinformation.",
    type: "likert"
  },
  {
    id: "ai_transparency",
    prompt: "AI tools explain why content is flagged as misinformation.",
    type: "likert"
  },
  {
    id: "collaboration_preference",
    prompt: "I prefer collaborating with peers when evaluating questionable information.",
    type: "likert"
  },
  {
    id: "student_reports",
    prompt: "Students regularly alert me to questionable information.",
    type: "likert"
  },
  {
    id: "time_to_verify",
    prompt: "How much time do you spend verifying information each week?",
    type: "multiple",
    options: ["<1 hour", "1-3 hours", "3-5 hours", "5-10 hours", ">10 hours"],
    required: true
  },
  {
    id: "confidence_without_ai",
    prompt: "I can reliably detect misinformation without AI assistance.",
    type: "likert"
  },
  {
    id: "benefits_ai",
    prompt: "AI tools save me time when assessing information quality.",
    type: "likert"
  },
  {
    id: "risk_false_positive",
    prompt: "I worry about AI falsely labeling accurate information as misinformation.",
    type: "likert"
  },
  {
    id: "risk_false_negative",
    prompt: "I worry about AI missing misinformation that should be flagged.",
    type: "likert"
  },
  {
    id: "training_format",
    prompt: "Preferred training format for misinformation detection skills",
    type: "multiple",
    options: ["Workshops", "Self-paced modules", "Peer mentoring", "Documentation", "Other"],
    required: true
  },
  {
    id: "feedback_loop",
    prompt: "I have a process to provide feedback on AI misinformation decisions.",
    type: "likert"
  },
  {
    id: "open_feedback",
    prompt: "Provide any additional feedback on hybrid AI misinformation workflows.",
    type: "text"
  }
];

export const surveySchema = z.object(
  Object.fromEntries(
    surveyQuestions.map((question) => [
      question.id,
      question.type === "text"
        ? z
            .string()
            .max(500, "Please keep responses under 500 characters")
            .optional()
        : z.string({
            required_error: "This question is required"
          })
    ])
  )
);

export type SurveyAnswers = z.infer<typeof surveySchema>;
