import {
  IndividualProject,
  type IndividualProjectProps,
} from "@/components/IndividualProject";
import prismInit from "@/assets/prism_init.png";
import prismRun from "@/assets/prism_run.png";
import prismDocs from "@/assets/prism_docs.png";
import altoConfig from "@/assets/alto_config.png";
import altoBuild from "@/assets/alto_build.png";
import beehiveCode from "@/assets/beehive_code.png";
import beehiveFigure from "@/assets/beehive_figure.png";
import integrationsFigure from "@/assets/integrations.png";
import chatFigure from "@/assets/chat.png";
import fullDemo from "@/assets/demo.gif";

import distillAgent from "@/assets/distill-agent.png";
import distillCheckpoints from "@/assets/distill-checkpoints.png";
import distillDatasets from "@/assets/distill-datasets.png";
import distillEvaluators from "@/assets/distill-evaluators.png";
import distillTraces1 from "@/assets/distill-traces-1.png";
import distillTraces2 from "@/assets/distill-traces-2.png";
import distillTraining from "@/assets/distill-training.png";

import distillLogo from "@/assets/logos/distill.svg";
import cmdaLogo from "@/assets/logos/cmda.png";
import prismLogo from "@/assets/logos/prism.png";
import altoLogo from "@/assets/logos/alto.png";
import beehiveLogo from "@/assets/logos/beehive.png";

const machineLearningProjectDetails: IndividualProjectProps[] = [
  {
    id: "distill",
    name: "Distill",
    type: "Agent evaluation & fine-tuning",
    description:
      "A LoRA supervised fine-tuning platform using an AI agent’s production traces. Ingest traces, judge each against plain-language rules, filter erroneous trajectories, and train a smaller open-weight model with the resulting data.",
    tags: [
      "Agent evaluation",
      "Supervised fine-tuning",
      "Decision models",
      "FastAPI",
      "React / TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "SQLModel",
      "Pydantic",
    ],
    links: [
      {
        label: "Visit website",
        url: "https://distill-dev-9e28817bc026.herokuapp.com/",
      },
    ],
    variant: "feature",
    logo: distillLogo,
    screenshots: [
      { src: distillAgent, label: "Agent configuration" },
      { src: distillEvaluators, label: "Evaluation rules" },
      { src: distillTraces1, label: "Production traces" },
      { src: distillTraces2, label: "Trace detail" },
      { src: distillDatasets, label: "Dataset creation" },
      { src: distillTraining, label: "Training runs" },
      { src: distillCheckpoints, label: "Model checkpoints" },
    ],
    previewIndex: 4,
  },
  {
    id: "cmda",
    name: "Cmd+A",
    type: "Enterprise knowledge search",
    description:
      "A GraphRAG agent that searches across a company’s knowledge repositories, including Slack, GitHub and Notion. Entity resolution connects different sources for more accurate, thorough answers.",
    tags: [
      "GraphRAG",
      "Entity resolution",
      "Neo4j",
      "Pinecone",
      "Kubernetes",
      "FastAPI",
      "React / TypeScript",
      "MongoDB",
      "Redis",
      "Docker",
      "SQLModel",
      "Pydantic",
    ],
    links: [
      { label: "Visit website", url: "https://cmda.mihir-trivedi.com/" },
      { label: "GitHub", url: "https://github.com/mtrivedi50/cmd-a" },
    ],
    variant: "feature",
    logo: cmdaLogo,
    screenshots: [
      { src: integrationsFigure, label: "Source integrations" },
      { src: chatFigure, label: "Knowledge assistant" },
      { src: fullDemo, label: "Demo" },
    ],
    previewIndex: 1,
  },
  {
    id: "tinygpt",
    name: "TinyGPT",
    type: "Transformer implementation",
    description:
      "Built GPT-2 from scratch, including causal multi-head self-attention, pre-norm residual blocks, learned positional embeddings, and weight sharing between the embedding and output head.",
    tags: [
      "PyTorch",
      "Transformers",
      "Distributed data parallel",
      "Gradient accumulation",
      "CUDA",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/mtrivedi50/til/tree/main/ml/gpt",
      },
    ],
    variant: "feature",
  },
];

const openSourceProjectDetails: IndividualProjectProps[] = [
  {
    id: "prism",
    name: "Prism",
    type: "Data orchestration",
    description:
      "Python data orchestration with runtime dependency declaration, a flexible CLI, integrations with databases and processing frameworks, and interactive dependency graph visualization.",
    tags: [
      "Workflow orchestration",
      "Dependency graphs",
      "CLI design",
      "SQL & Spark integrations",
      "Graph visualization",
      "Python",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/runprism/prism" },
      { label: "Docs", url: "https://docs.runprism.com/" },
    ],
    variant: "oss",
    logo: prismLogo,
    repo: "runprism/prism",
    screenshots: [
      { src: prismInit, label: "Project initialization" },
      { src: prismRun, label: "Workflow execution" },
      { src: prismDocs, label: "Documentation and graph visualization" },
    ],
    previewIndex: 2,
  },
  {
    id: "alto",
    name: "Alto",
    type: "Cloud execution",
    description:
      "Cloud deployment in Python. Run Python functions, programs, modules, and Jupyter notebooks on virtual machines, with support for containerization through Docker.",
    tags: [
      "Remote code execution",
      "Cloud provisioning",
      "Containerization",
      "AWS EC2",
      "Docker",
      "Python",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/runprism/alto" },
      {
        label: "Docs",
        url: "https://alto.mintlify.app/welcome/v0.0.8/welcome",
      },
    ],
    variant: "oss",
    logo: altoLogo,
    repo: "runprism/alto",
    screenshots: [
      { src: altoConfig, label: "Configuration" },
      { src: altoBuild, label: "Remote build output" },
    ],
    previewIndex: 1,
  },
  {
    id: "beehive",
    name: "Beehive",
    type: "Multi-agent orchestration",
    description:
      "An LLM agent orchestration framework with sequential and hierarchical chats, multi-agent collaboration and debates, conditional flows, loops, and feedback.",
    tags: [
      "Multi-agent systems",
      "Hierarchical agents",
      "Conditional workflows",
      "Agent memory & feedback",
      "ReAct",
      "Python",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/beehivehq/beehive-ai" },
      { label: "Docs", url: "https://beehivehq.github.io/beehive-ai/" },
    ],
    variant: "oss",
    logo: beehiveLogo,
    repo: "beehivehq/beehive-ai",
    screenshots: [
      { src: beehiveCode, label: "Agent orchestration code" },
      { src: beehiveFigure, label: "Multi-agent workflow diagram" },
    ],
    previewIndex: 1,
  },
];

export function Projects() {
  return (
    <>
      <section
        id="ai-ml"
        className="project-section"
        aria-labelledby="ai-title"
      >
        <div className="section-head">
          <h2 id="ai-title">AI/ML projects</h2>
          <p>Agent systems, evaluation, and deep learning.</p>
        </div>
        <div className="feature-list">
          {machineLearningProjectDetails.map((project) => (
            <IndividualProject key={project.id} {...project} />
          ))}
        </div>
      </section>
      <section
        id="open-source"
        className="project-section"
        aria-labelledby="oss-title"
      >
        <div className="section-head">
          <h2 id="oss-title">Open-source projects</h2>
          <p>Tools for orchestrating data, code, and agents.</p>
        </div>
        <div className="oss-grid">
          {openSourceProjectDetails.map((project) => (
            <IndividualProject key={project.id} {...project} />
          ))}
        </div>
      </section>
    </>
  );
}
