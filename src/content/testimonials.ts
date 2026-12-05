/**
 * Patient and family experiences, shared with permission.
 * Lightly edited for length, spelling and privacy: names, diagnoses, medicines,
 * other clinicians and places have been removed. Omissions are marked with an ellipsis.
 * These are the built-in fallback; the live list is managed in the website editor.
 */

export type Testimonial = {
  id: string;
  /** Short excerpt for cards */
  quote: string;
  /** Who is speaking, anonymised */
  attribution: string;
  /** Area of care, shown under the attribution */
  context?: string;
  /** Fuller account for the Patient experiences page, one paragraph per item */
  full?: string[];
  showOnHome: boolean;
};

export type LongAccountSection = { heading: string; paragraphs: string[] };

export const testimonials: Testimonial[] = [
  {
    id: "complex-care",
    quote:
      "He makes you feel seen, heard, understood and cared for, without losing sight of the fact that recovery also requires accountability, effort and a willingness to confront difficult things.",
    attribution: "Patient",
    context: "Adult psychiatry",
    showOnHome: true,
  },
  {
    id: "recovery",
    quote:
      "Reception and admission process was very smooth… The entire stay at the facility was great… Recovery is very possible.",
    attribution: "Private client",
    context: "Addiction recovery",
    full: [
      "Early this year, I had the opportunity to be admitted as a private client for detoxification. My employer did a great job by arranging my admission, and that is where my recovery journey began.",
      "Reception and admission were very smooth. I was given all the information I would need during my stay and shown to my room, which was already prepared. Three nurses were assigned to me, and they were all so professional, making sure my stay was comfortable. They also made sure my preferred meals were arranged and delivered on time.",
      "I met Dr Sedohia one to one every day for counselling, advice and practical, real-life guidance through reading and daily assignments.",
      "The entire stay was great, and I am personally grateful for being helped through my addiction onto the real path of recovery. I am now more than nine months into my recovery. I will gladly recommend Calm Restored Wellness to anyone who wants a new way of life and is ready to take the path of recovery. Look no further; they are just a call away. Recovery is very possible.",
    ],
    showOnHome: true,
  },
  {
    id: "parent",
    quote:
      "When my son was struggling with so many issues, Dr Albert was there to help him, and he became stable in a very short time. He still calls my son to check on him.",
    attribution: "Parent of a patient",
    context: "Family support",
    full: [
      "Dr Albert was introduced to our family by another doctor when my son was struggling with so many issues. Dr Albert was there to help him, and he became stable in a very short time.",
      "My family and I are very grateful to him for helping my son recover from the trauma he was going through. In fact, he still calls my son to check on him. Thank you so much, Doctor.",
    ],
    showOnHome: true,
  },
  {
    id: "adult-support",
    quote: "My motivation, action and overall quality of life have improved since we started working together. He is very professional yet warm and open.",
    attribution: "Patient",
    context: "Adult psychiatry",
    full: [
      "Dr Albert has been a great support for me through the past few months. I was referred to him by a friend, and though I had received a prior diagnosis elsewhere, I could not get the treatment and support I needed until Dr Albert was recommended to me.",
      "My motivation, action and overall quality of life have improved since we started working together. He is very professional yet warm and open. I cannot recommend him enough to anyone who needs mental health assessment and support.",
    ],
    showOnHome: false,
  },
  {
    id: "gratitude",
    quote: "Your services have been great: good healthcare and friendly staff. You are God-sent.",
    attribution: "Patient",
    full: [
      "I think your services have been great: good healthcare and friendly staff. If you ask me, all I can say is God bless you and your family. May God make you more knowledgeable and strengthen you in many ways. You are God-sent.",
    ],
    showOnHome: false,
  },
  {
    id: "family-recommendation",
    quote: "I will recommend Dr Albert Sedohia to any family who is going through mental health issues.",
    attribution: "Family member",
    showOnHome: false,
  },
];

/** The long written review, presented as themed excerpts on the Patient experiences page. */
export const longAccount = {
  title: "A patient's account",
  intro:
    "One patient wrote a detailed review of their first year of care. These excerpts are shared with their permission.",
  attribution: "Patient, adult psychiatry",
  sections: [
    {
      heading: "Trust, after difficult experiences",
      paragraphs: [
        "By that point, I had grown increasingly weary and apprehensive about engaging with psychiatrists and mental health professionals… My experience with Dr Sedohia, however, has been genuinely transformative.",
      ],
    },
    {
      heading: "Thorough, and never rushed",
      paragraphs: [
        "He did not rush to arrive at my diagnosis. Instead, he took the time, across multiple consultations, to develop a deeper and more comprehensive understanding of my experiences, challenges and history… He did not merely take his time; he consistently made time for me.",
      ],
    },
    {
      heading: "Care that is joined up",
      paragraphs: [
        "One of the things I appreciated from the outset was his intentionality in working collaboratively with my psychologist, ensuring a more holistic and coordinated approach to my care… Rather than treating my mental health in isolation, he recognises the importance of the broader ecosystem of support, communication and care around a patient.",
      ],
    },
    {
      heading: "Support between appointments",
      paragraphs: [
        "He consistently checks in on me of his own accord, even outside consultations, simply to see how I am doing and how I am coping… It is reassuring to know that his interest in my progress is not confined to appointments.",
      ],
    },
    {
      heading: "Practical tools for recovery",
      paragraphs: [
        "One of the most transformative interventions Dr Sedohia introduced into my mental health recovery journey has been a mental health tracker… It has helped me recognise patterns in my behaviour and emotional states, identify triggers, understand recurring urges and become more deliberate about addressing harmful patterns.",
      ],
    },
    {
      heading: "Encouragement to grow",
      paragraphs: [
        "He strikes an admirable balance between comforting and validating a patient's debilitating mental pain, while also encouraging them to confront the difficult but necessary work of recovery… He knows when to offer reassurance and when to push you, and I have found that balance invaluable.",
      ],
    },
    {
      heading: "A warm team",
      paragraphs: [
        "The nurses at the centre are exceptionally warm, sweet, welcoming and supportive… It reflects a culture of care in which patients' comfort, dignity and wellbeing are genuinely prioritised.",
      ],
    },
  ] satisfies LongAccountSection[],
  closing:
    "I would wholeheartedly recommend Dr Albert Sedohia and Calm Restored Wellness to anyone seeking psychiatric care, particularly individuals who may have complex mental health needs or who, like me, have become apprehensive or discouraged by previous experiences with mental health professionals.",
};

export const testimonialsNote =
  "Shared with permission. Names and identifying details have been removed. Every person's experience is different, and these accounts do not guarantee a particular outcome.";
