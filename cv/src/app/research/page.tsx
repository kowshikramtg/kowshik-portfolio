"use client";

import { motion } from "framer-motion";
import { Roboto } from "next/font/google";
import { ShineBorder } from "@/components/magicui/shine-border";
import {
  ArrowLeft,
  ExternalLink,
  BookOpen,
  Cpu,
  Database,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookmarkCard } from "@/components/bookmark-card";
import { SiteNav } from "@/components/site-nav";
import { RESUME_DATA } from "@/data/resume-data";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const completedExploration = {
  title: "Neural networks, backpropagation and optimizers",
  question:
    "How do gradients flow through a network, and how do optimizers use them to update its parameters?",
  approach:
    "I worked through a small neural network with two hidden layers, ReLU activations and squared-error loss.",
  work: "I derived the gradients with the chain rule, then compared SGD, momentum, RMSProp and Adam in a notebook that visualizes parameter and loss changes.",
  observation:
    "Backpropagation computes gradients; an optimizer uses those gradients to update parameters. The notebook makes the update behavior easier to inspect than equations alone.",
};

const ongoingResearch = [
  {
    title: "IndicVoices dataset exploration",
    status: "Ongoing",
    icon: <Database className="h-4 w-4" />,
    question:
      "How can IndicVoices support speech-AI work for Indian languages?",
    approach: "Exploring the dataset as part of ongoing speech research.",
    work: "I’m reviewing the dataset for this work. The subset and processing details are not public yet.",
    observation:
      "I’m keeping conclusions private until the exploration and any evaluation are ready to share.",
  },
  {
    title: "TEN VAD and Silero VAD",
    status: "Ongoing",
    icon: <BarChart3 className="h-4 w-4" />,
    question:
      "How do TEN VAD and Silero VAD behave in the speech settings I’m studying?",
    approach: "Benchmarking the two voice activity detection systems.",
    work: "The dataset, evaluation setup and results are private while the work is in progress.",
    observation:
      "I’ll share findings after the evaluation is complete; I’m not making a performance claim yet.",
  },
  {
    title: "SraVaani research",
    status: "Ongoing",
    icon: <Cpu className="h-4 w-4" />,
    question:
      "Speech-AI research questions explored through the SraVaani work.",
    approach: "Ongoing work in AI Labs.",
    work: "The model, methods and my specific experiments are not public yet.",
    observation:
      "I’m not listing results or technical claims until the work can be described and supported publicly.",
  },
  {
    title: "LoRA and model fine-tuning",
    status: "Ongoing",
    icon: <Cpu className="h-4 w-4" />,
    question:
      "How can parameter-efficient fine-tuning adapt transformer models?",
    approach: "Working with LoRA for transformer fine-tuning.",
    work: "This area is listed in my resume; I’m preparing the model and training details before sharing a project write-up.",
    observation:
      "No model-specific results or performance numbers are published here.",
  },
];

const resources = [
  {
    title: "Optimizers article",
    url: "https://kowshiktg3014.medium.com/optimizers-b313185dd432",
    icon: <BookOpen className="h-4 w-4" />,
    description:
      "The article and notebook behind the neural-network and optimizer walkthrough.",
  },
  {
    title: "Optimizer notebook",
    url: "https://colab.research.google.com/drive/14_olwiDobgLGY2aLXZEhH20NzgEKyvbd?usp=drive_link",
    icon: <ExternalLink className="h-4 w-4" />,
    description:
      "A notebook demonstrating the network, loss and optimizer updates.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AIResearchPage() {
  return (
    <main id="main" className="container mx-auto max-w-5xl px-4 py-16">
      <div className="mb-12">
        <SiteNav />
      </div>

      <Link href="/" className="mb-8 inline-block">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Button>
      </Link>

      <div className="relative mb-12 overflow-hidden rounded-xl">
        <ShineBorder
          shineColor={["#4F46E5", "#EC4899", "#8B5CF6"]}
          borderWidth={3}
          duration={8}
        />
        <div className="relative z-10 rounded-xl bg-card p-8">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full">
              <Image
                src={RESUME_DATA.avatarUrl}
                alt={`Portrait of ${RESUME_DATA.name}`}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="mb-2 text-3xl font-bold">
                AI/ML Research & Technical Exploration
              </h1>
              <p className="text-lg text-muted-foreground">
                Notes on what I’m studying, testing and learning across machine
                learning and speech AI.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                {RESUME_DATA.contact.social
                  .filter((social) =>
                    ["GitHub", "Hugging Face", "Medium"].includes(social.name),
                  )
                  .map((social) => (
                    <Button
                      key={social.name}
                      variant="outline"
                      size="sm"
                      asChild
                      className="gap-1"
                    >
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {social.name}
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                    </Button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${roboto.className} prose dark:prose-invert mb-12 max-w-none`}
      >
        <h2 className="mb-2 text-xl font-bold">How I use this page</h2>
        <p className="text-md mb-4">
          I keep research separate from finished projects. The published
          optimizer walkthrough is documented below; the speech-AI entries are
          ongoing work, and I’m not sharing private datasets, evaluation details
          or results.
        </p>
      </motion.section>

      <motion.section
        variants={itemVariants}
        initial="hidden"
        animate="show"
        className="mb-16 border-t pt-12"
      >
        <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold">
          <Badge className="h-7 text-base">01</Badge>
          Completed technical exploration
        </h2>
        <Card className="border-primary/10 bg-primary/5 p-3 sm:p-4">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle className="text-xl font-semibold">
                {completedExploration.title}
              </CardTitle>
              <Badge variant="outline">Write-up published</Badge>
            </div>
            <CardDescription>{completedExploration.question}</CardDescription>
          </CardHeader>
          <CardContent className="mt-4 space-y-4 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">Approach:</strong>{" "}
              {completedExploration.approach}
            </p>
            <p>
              <strong className="text-foreground">What I did:</strong>{" "}
              {completedExploration.work}
            </p>
            <p>
              <strong className="text-foreground">What I learned:</strong>{" "}
              {completedExploration.observation}
            </p>
          </CardContent>
        </Card>
      </motion.section>

      <motion.section
        variants={itemVariants}
        initial="hidden"
        animate="show"
        className={`${roboto.className} mb-16 border-t pt-12`}
      >
        <h2 className="mb-1 text-3xl font-bold">Research status</h2>
        <p className="mb-8 text-lg text-muted-foreground">
          I keep completed explorations separate from work that is still in
          progress.
        </p>
        <div className="relative">
          <div className="absolute bottom-0 left-[15px] top-0 w-0.5 bg-primary/20 md:left-1/2" />
          <div className="space-y-12">
            {[
              {
                date: "Completed",
                title: "Neural networks and optimizers",
                description:
                  "Wrote and shared a notebook comparing SGD, momentum, RMSProp and Adam on a small network.",
              },
              {
                date: "Ongoing",
                title: "IndicVoices and speech AI",
                description:
                  "Exploring IndicVoices as part of ongoing speech-AI work. Dataset and experiment details are not public yet.",
              },
              {
                date: "Ongoing",
                title: "Voice activity detection",
                description:
                  "Comparing TEN VAD and Silero VAD. The dataset, evaluation method and results remain private while the work continues.",
              },
              {
                date: "Ongoing",
                title: "SraVaani and model fine-tuning",
                description:
                  "Continuing research work in AI Labs. Specific models, methods and findings will be shared when they are ready to publish.",
              },
            ].map((milestone, index) => (
              <div
                key={milestone.title}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="absolute left-[7px] h-6 w-6 rounded-full border-4 border-primary/30 bg-background md:left-1/2 md:-ml-[11px]" />
                <div className="ml-10 md:ml-0 md:w-[calc(50%-20px)]">
                  <div className="rounded-lg border bg-card p-4 shadow-sm">
                    <Badge variant="outline" className="mb-2">
                      {milestone.date}
                    </Badge>
                    <h3 className="text-lg font-bold">{milestone.title}</h3>
                    <p className="font-mono text-muted-foreground text-sm">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mb-16 space-y-8 border-t pt-12"
      >
        <div>
          <h2 className="mb-1 text-2xl font-bold">Ongoing research</h2>
          <p className="text-md text-muted-foreground">
            These are active explorations, not completed products. I’ll add
            methods and findings when they are ready to share.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ongoingResearch.map((research, index) => (
            <motion.div key={research.title} variants={itemVariants}>
              <Card className="h-full border border-muted transition-colors hover:border-primary/30">
                <CardHeader className="p-4 pb-0 sm:p-5 sm:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{research.icon}</span>
                      <CardTitle className="text-lg">
                        {research.title}
                      </CardTitle>
                    </div>
                    <Badge variant="outline">{research.status}</Badge>
                  </div>
                  <CardDescription>{research.question}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 p-4 pt-3 font-[inherit] text-sm text-muted-foreground sm:p-5 sm:pt-3">
                  <p className="font-mono">
                    <strong className="text-foreground">Approach:</strong>{" "}
                    {research.approach}
                  </p>
                  <p className="font-mono">
                    <strong className="text-foreground">What I’m doing:</strong>{" "}
                    {research.work}
                  </p>
                  <p className="font-mono">
                    <strong className="text-foreground">Current note:</strong>{" "}
                    {research.observation}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="mb-12 border-t pt-12">
        <h2 className="mb-1 text-2xl font-bold">How I share research?</h2>
        <p className="mb-6 text-md">
          I want each write-up to make it clear what I tested and what the
          evidence supports. If a dataset or result is private, I say so rather
          than presenting an unsupported conclusion.
        </p>
        <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              title: "Start with a question",
              description:
                "State the behavior, model or technical detail I am trying to understand.",
            },
            {
              title: "Describe the method",
              description:
                "Name the model, data and setup when those details can be shared.",
            },
            {
              title: "Separate observation from claim",
              description:
                "Report what I saw in the experiment without turning it into an unsupported benchmark.",
            },
            {
              title: "Mark the status",
              description:
                "Make it clear whether the work is completed, ongoing or exploratory.",
            },
          ].map((principle) => (
            <Card key={principle.title}>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {principle.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {principle.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="border-t pt-12"
      >
        <motion.div variants={itemVariants}>
          <h2 className="mb-6 text-3xl font-bold">Notes and resources</h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {resources.map((resource, index) => (
            <motion.div key={resource.url} variants={itemVariants}>
              <BookmarkCard link={resource} />
            </motion.div>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
