import { Topic } from '../models/dsa.models';

export const DEVOPS_DATA: Topic[] = [
  // --- LEARNING TRACK ---
  {
    id: 'do-learn-docker',
    name: 'Containerization (Docker)',
    icon: '🐳',
    category: 'DevOps & CI/CD',
    subType: 'learning',
    description: 'Understanding containers, images, and the Docker ecosystem.',
    order: 1,
    problems: [
      { id: 'dod-1', title: 'Virtual Machines vs Containers', difficulty: 'Easy', leetcodeUrl: 'https://www.docker.com/resources/what-container/', status: 'todo' },
      { id: 'dod-2', title: 'Docker Architecture (Daemon, Client, Registry)', difficulty: 'Medium', leetcodeUrl: 'https://docs.docker.com/get-started/overview/', status: 'todo' },
      { id: 'dod-3', title: 'Images, Containers, and Layers', difficulty: 'Medium', leetcodeUrl: 'https://docs.docker.com/build/guide/layers/', status: 'todo' },
      { id: 'dod-4', title: 'Docker Volumes & Persistent Storage', difficulty: 'Medium', leetcodeUrl: 'https://docs.docker.com/storage/volumes/', status: 'todo' },
      { id: 'dod-5', title: 'Docker Networking (Bridge, Host, Overlay)', difficulty: 'Medium', leetcodeUrl: 'https://docs.docker.com/network/', status: 'todo' },
    ]
  },
  {
    id: 'do-learn-k8s',
    name: 'Orchestration (Kubernetes)',
    icon: '☸️',
    category: 'DevOps & CI/CD',
    subType: 'learning',
    description: 'Core concepts of managing containerized applications at scale.',
    order: 2,
    problems: [
      { id: 'dok-1', title: 'K8s Architecture (Control Plane vs Worker Nodes)', difficulty: 'Medium', leetcodeUrl: 'https://kubernetes.io/docs/concepts/architecture/', status: 'todo' },
      { id: 'dok-2', title: 'Pods, ReplicaSets, and Deployments', difficulty: 'Medium', leetcodeUrl: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/', status: 'todo' },
      { id: 'dok-3', title: 'Services (ClusterIP, NodePort, LoadBalancer)', difficulty: 'Medium', leetcodeUrl: 'https://kubernetes.io/docs/concepts/services-networking/service/', status: 'todo' },
      { id: 'dok-4', title: 'ConfigMaps & Secrets', difficulty: 'Medium', leetcodeUrl: 'https://kubernetes.io/docs/concepts/configuration/configmap/', status: 'todo' },
      { id: 'dok-5', title: 'Ingress Controllers', difficulty: 'Hard', leetcodeUrl: 'https://kubernetes.io/docs/concepts/services-networking/ingress/', status: 'todo' },
    ]
  },
  {
    id: 'do-learn-cicd',
    name: 'CI/CD Pipelines (Jenkins/GH Actions)',
    icon: '🔄',
    category: 'DevOps & CI/CD',
    subType: 'learning',
    description: 'Continuous Integration, Delivery, and Deployment principles.',
    order: 3,
    problems: [
      { id: 'doci-1', title: 'Continuous Integration vs Delivery vs Deployment', difficulty: 'Easy', leetcodeUrl: 'https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment', status: 'todo' },
      { id: 'doci-2', title: 'Jenkins Architecture (Master/Agent)', difficulty: 'Medium', leetcodeUrl: 'https://www.jenkins.io/doc/book/architecture/', status: 'todo' },
      { id: 'doci-3', title: 'Pipeline as Code (Jenkinsfile / YAML)', difficulty: 'Medium', leetcodeUrl: 'https://www.jenkins.io/doc/book/pipeline/', status: 'todo' },
      { id: 'doci-4', title: 'Artifact Management & Registries', difficulty: 'Easy', leetcodeUrl: 'https://about.gitlab.com/topics/devops/what-is-artifact-management/', status: 'todo' },
    ]
  },

  // --- PRACTICE TRACK ---
  {
    id: 'do-prac-docker',
    name: 'Practical Containerization',
    icon: '🛠️',
    category: 'DevOps & CI/CD',
    subType: 'practice',
    description: 'Writing optimal Dockerfiles and Compose setups.',
    order: 4,
    problems: [
      { id: 'dopd-1', title: 'Write a Multi-Stage Dockerfile for Angular/Node', difficulty: 'Medium', leetcodeUrl: 'https://docs.docker.com/build/building/multi-stage/', status: 'todo' },
      { id: 'dopd-2', title: 'Optimize Docker Image Size & Security', difficulty: 'Hard', leetcodeUrl: 'https://docs.docker.com/develop/develop-images/dockerfile_best-practices/', status: 'todo' },
      { id: 'dopd-3', title: 'Docker Compose for Local Dev (App + DB)', difficulty: 'Medium', leetcodeUrl: 'https://docs.docker.com/compose/', status: 'todo' },
    ]
  },
  {
    id: 'do-prac-k8s',
    name: 'Practical Kubernetes',
    icon: '🚢',
    category: 'DevOps & CI/CD',
    subType: 'practice',
    description: 'Creating YAML manifests for deployments.',
    order: 5,
    problems: [
      { id: 'dopk-1', title: 'Create a Deployment with Rolling Updates', difficulty: 'Medium', leetcodeUrl: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/', status: 'todo' },
      { id: 'dopk-2', title: 'Expose an App using a Service and Ingress', difficulty: 'Hard', leetcodeUrl: 'https://kubernetes.io/docs/tasks/access-application-cluster/ingress-minikube/', status: 'todo' },
      { id: 'dopk-3', title: 'Inject Environment Variables using ConfigMaps', difficulty: 'Medium', leetcodeUrl: 'https://kubernetes.io/docs/tasks/configure-pod-container/configure-pod-configmap/', status: 'todo' },
    ]
  },
  {
    id: 'do-prac-cicd',
    name: 'Pipeline Design',
    icon: '🚀',
    category: 'DevOps & CI/CD',
    subType: 'practice',
    description: 'Designing deployment workflows.',
    order: 6,
    problems: [
      { id: 'dopc-1', title: 'Design a Jenkins Declarative Pipeline (Build, Test, Push)', difficulty: 'Medium', leetcodeUrl: 'https://www.jenkins.io/doc/pipeline/tour/hello-world/', status: 'todo' },
      { id: 'dopc-2', title: 'Implement Zero-Downtime Deployment in CI/CD', difficulty: 'Hard', leetcodeUrl: 'https://martinfowler.com/bliki/BlueGreenDeployment.html', status: 'todo' },
    ]
  }
];
