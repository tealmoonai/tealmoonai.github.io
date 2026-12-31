export type LegalSection = {
  id: string
  title: string
  before?: string
  list?: string[]
  after?: string
}

export type LegalDocument = {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

export const privacyPolicy: LegalDocument = {
  title: "Privacy policy",
  updated: "December 14, 2026",
  intro:
    "This policy explains how TealMoon AI (“we”, “us”) handles information when you use tealmoonai.com and our published models.",
  sections: [
    {
      id: "information-we-collect",
      title: "Information we collect",
      list: [
        "Messages you send us, such as emails with your name and address.",
        "Basic technical data (for example IP address, browser type and pages visited) that our hosting provider may log to run and secure the site.",
      ],
      after:
        "If you use TealMoon Chat (chat.tealmoonai.com), we also collect the conversations you have, any feedback you give (such as thumbs up or down and comments), and basic account details such as an email address if you sign in. This website does not use advertising trackers.",
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      before:
        "We use this information to answer messages, keep the site secure and improve it. We do not sell personal information.",
    },
    {
      id: "third-party-sites",
      title: "Model downloads and third-party sites",
      before:
        "Our models are hosted on Hugging Face and our code on GitHub. When you use those services, their own privacy policies apply. Running a downloaded model on your own device does not send your prompts to us.",
    },
    {
      id: "how-we-train",
      title: "How we train our models",
      before:
        "We train and fine-tune models on a mix of publicly available datasets, licensed data, synthetic data and outputs from other AI systems, used in line with the terms of each source. We do not train on emails you send us, and we do not use customer data from custom fine-tuning projects for our public models unless the customer agrees in writing. Conversations and feedback in TealMoon Chat are handled as described in the next section. If you believe a model reveals your personal information, contact us and we will review it.",
    },
    {
      id: "tealmoon-chat",
      title: "TealMoon Chat, your conversations and feedback",
      before:
        "TealMoon Chat is free. In return, we may use your conversations and feedback to evaluate, improve and train our models. Before we do, we remove obvious identifiers such as names, emails and phone numbers where we reasonably can, but this cannot be perfect, so please do not enter passwords, financial details, health records or other sensitive information.",
      list: [
        "You can opt out of training in the chat settings, or by emailing us. Opting out does not affect your use of the service.",
        "You can delete conversations or ask us to delete your account. We will remove them from our active systems, and we will not use them in future training runs. Data already learned by a past model version cannot be individually removed from it.",
        "We do not sell your conversations, and we share them only with providers that help us run the service, under confidentiality terms.",
        "Conversations may be reviewed by our team to fix problems and prevent abuse.",
      ],
    },
    {
      id: "customer-data",
      title: "Customer data and custom fine-tuning",
      before:
        "If you ask us to fine-tune a model on your data, we act on your instructions. We use that data only to build, test and support your model, keep it confidential, and delete it when the project ends or you ask, as set out in our written agreement. You confirm you have the right to give us the data, including any personal data in it.",
    },
    {
      id: "retention-and-security",
      title: "Retention and security",
      before:
        "We keep messages only as long as needed to respond and for reasonable records, and we take reasonable steps to protect them. No system is perfectly secure.",
    },
    {
      id: "your-rights",
      title: "Your rights",
      before:
        "Depending on where you live, you may have the right to access, correct or delete your personal information. Email us to make a request.",
    },
    {
      id: "children",
      title: "Children",
      before:
        "Our services are not directed to children under 13, and we do not knowingly collect their information.",
    },
    {
      id: "changes",
      title: "Changes and contact",
      before:
        "We may update this policy and will change the date above when we do.",
    },
  ],
}

export const termsOfUse: LegalDocument = {
  title: "Terms of use",
  updated: "December 14, 2026",
  intro: "By using tealmoonai.com or our models, you agree to these terms.",
  sections: [
    {
      id: "website-use",
      title: "Website use",
      before:
        "Use the site lawfully. Do not attempt to disrupt it, gain unauthorized access, or misuse its content.",
    },
    {
      id: "models-and-licenses",
      title: "Models and licenses",
      before:
        "Each model is released under the license stated on its Hugging Face page, which also includes the license of its base model. You must follow both. Those licenses, not these terms, govern your use of the model weights.",
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      before:
        "You may not use our models to break the law, harm or harass others, produce malware, deceive people at scale, or generate content that exploits minors.",
    },
    {
      id: "tealmoon-chat",
      title: "TealMoon Chat",
      before:
        "TealMoon Chat is offered free and may change, limit usage or be paused at any time. You are responsible for what you enter and must have the right to share it. You keep ownership of your content, and you give us a license to store it, process it and, unless you opt out as described in our Privacy policy, use it with your feedback to improve and train our models. Do not use the chat to get around safety limits, scrape the service, or overload it.",
    },
    {
      id: "custom-fine-tuning",
      title: "Custom fine-tuning services",
      before:
        "Custom projects are covered by a separate written agreement that sets scope, fees, data handling and ownership of the resulting model. If it conflicts with these terms, that agreement applies. You must have the legal right to provide any data you send us.",
    },
    {
      id: "no-professional-advice",
      title: "No professional advice",
      before:
        "Model outputs may be inaccurate or incomplete. They are not medical, legal, financial or other professional advice. Verify important outputs and consult a qualified professional.",
    },
    {
      id: "disclaimer",
      title: "Disclaimer and liability",
      before:
        "The site and models are provided “as is” without warranties. To the fullest extent allowed by law, TealMoon AI is not liable for damages arising from their use.",
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      before:
        "The TealMoon AI name, logo and site content belong to us unless stated otherwise. Open-source code and models are covered by their own licenses.",
    },
    {
      id: "changes",
      title: "Changes and contact",
      before:
        "We may update these terms and will change the date above when we do. Continued use means you accept the update.",
    },
  ],
}
