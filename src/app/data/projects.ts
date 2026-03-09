export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  category: 'web' | 'opensource' | 'fullstack';
  imageUrl?: string;
  challenge?: string;
  architecture?: string;
  codeHighlight?: {
    title: string;
    code: string;
    language: string;
  };
  performance?: {
    lighthouse: number;
    loadTime: string;
    scalability: string;
  };
}

export const projects: Project[] = [
  {
    id: 'realtime-collab-platform',
    title: 'Real-Time Collaboration Platform',
    description: 'A WebSocket-based collaborative workspace with live cursors, document editing, and presence indicators.',
    techStack: ['TypeScript', 'React', 'Node.js', 'WebSocket', 'Redis', 'PostgreSQL'],
    githubUrl: 'https://github.com/yourusername/collab-platform',
    liveUrl: 'https://collab-demo.example.com',
    category: 'fullstack',
    challenge: 'Building a low-latency collaboration system that can scale to 10k+ concurrent users while maintaining sub-100ms message delivery.',
    architecture: 'Microservices architecture with Node.js backend clusters, Redis pub/sub for real-time messaging, PostgreSQL for persistence, and React frontend with WebSocket client. Implemented operational transform (OT) for conflict-free collaborative editing.',
    codeHighlight: {
      title: 'Operational Transform Implementation',
      language: 'typescript',
      code: `// Conflict-free text transformation
function transform(op1: Operation, op2: Operation): Operation {
  if (op1.position < op2.position) {
    return op2;
  } else if (op1.position > op2.position) {
    return {
      ...op2,
      position: op2.position + (op1.type === 'insert' ? op1.text.length : -1)
    };
  }
  // Handle simultaneous edits at same position
  return op1.clientId > op2.clientId ? op1 : op2;
}`
    },
    performance: {
      lighthouse: 98,
      loadTime: '1.2s (FCP)',
      scalability: '10,000+ concurrent connections'
    }
  },
  {
    id: 'graphql-api-gateway',
    title: 'GraphQL API Gateway',
    description: 'High-performance API gateway with schema stitching, caching, and rate limiting for microservices.',
    techStack: ['GraphQL', 'Apollo Server', 'TypeScript', 'Docker', 'Kubernetes'],
    githubUrl: 'https://github.com/yourusername/graphql-gateway',
    liveUrl: 'https://api-gateway-demo.example.com',
    category: 'opensource',
    challenge: 'Unifying 12+ REST microservices into a single GraphQL endpoint while maintaining <50ms p95 latency.',
    architecture: 'Apollo Federation with schema stitching across services. Implemented DataLoader for N+1 query optimization, Redis for distributed caching, and custom middleware for authentication and rate limiting.',
    codeHighlight: {
      title: 'DataLoader with Caching Strategy',
      language: 'typescript',
      code: `// Batched data loading with Redis cache
const userLoader = new DataLoader(async (ids: string[]) => {
  const cached = await redis.mget(ids.map(id => \`user:\${id}\`));
  const uncachedIds = ids.filter((_, i) => !cached[i]);
  
  if (uncachedIds.length) {
    const users = await db.users.findMany({ 
      where: { id: { in: uncachedIds } } 
    });
    await Promise.all(
      users.map(u => redis.setex(\`user:\${u.id}\`, 300, JSON.stringify(u)))
    );
  }
  
  return ids.map((id, i) => 
    cached[i] ? JSON.parse(cached[i]) : users.find(u => u.id === id)
  );
}, { cache: true });`
    },
    performance: {
      lighthouse: 95,
      loadTime: '45ms (avg API response)',
      scalability: '50,000 req/min sustained'
    }
  },
  {
    id: 'serverless-video-processor',
    title: 'Serverless Video Processing Pipeline',
    description: 'AWS Lambda-based video transcoding and thumbnail generation system with S3 and CloudFront.',
    techStack: ['AWS Lambda', 'S3', 'CloudFront', 'FFmpeg', 'Python', 'Terraform'],
    githubUrl: 'https://github.com/yourusername/video-processor',
    liveUrl: 'https://video-demo.example.com',
    category: 'fullstack',
    challenge: 'Processing 4K videos in parallel while keeping costs under $0.02 per video and maintaining 99.9% uptime.',
    architecture: 'Event-driven serverless architecture using S3 triggers, Lambda for processing, DynamoDB for job tracking, and CloudFront for CDN delivery. Implemented chunked processing for videos >1GB.',
    codeHighlight: {
      title: 'Parallel Video Processing',
      language: 'python',
      code: `# Lambda handler for chunked video processing
def process_video_chunk(event, context):
    s3_bucket = event['Records'][0]['s3']['bucket']['name']
    video_key = event['Records'][0]['s3']['object']['key']
    
    # Split video into chunks for parallel processing
    chunks = split_video(s3_bucket, video_key, chunk_size=60)
    
    # Process chunks in parallel using Lambda invocations
    with ThreadPoolExecutor(max_workers=10) as executor:
        futures = [
            executor.submit(transcode_chunk, chunk, ['720p', '1080p', '4k'])
            for chunk in chunks
        ]
        results = [f.result() for f in futures]
    
    # Concatenate processed chunks
    return merge_chunks(results)`
    },
    performance: {
      lighthouse: 92,
      loadTime: '< 3s video start',
      scalability: '500+ concurrent videos'
    }
  },
  {
    id: 'react-state-library',
    title: 'Reactive State Management Library',
    description: 'Lightweight state management library with React hooks, inspired by signals and fine-grained reactivity.',
    techStack: ['TypeScript', 'React', 'Vite', 'Vitest'],
    githubUrl: 'https://github.com/yourusername/react-signals',
    liveUrl: 'https://npmjs.com/package/react-signals-demo',
    category: 'opensource',
    challenge: 'Creating a state library with zero dependencies that outperforms Redux in re-render efficiency.',
    architecture: 'Proxy-based reactivity system with automatic dependency tracking. Uses WeakMap for component subscriptions and batch updates for optimal performance.',
    codeHighlight: {
      title: 'Signal Implementation with Auto-tracking',
      language: 'typescript',
      code: `// Fine-grained reactivity with automatic dependency tracking
const createSignal = <T>(initialValue: T) => {
  let value = initialValue;
  const subscribers = new Set<() => void>();
  
  return {
    get value() {
      const current = activeEffect.current;
      if (current) subscribers.add(current);
      return value;
    },
    set value(newValue: T) {
      if (value !== newValue) {
        value = newValue;
        queueMicrotask(() => 
          subscribers.forEach(fn => fn())
        );
      }
    }
  };
};`
    },
    performance: {
      lighthouse: 100,
      loadTime: '< 5KB bundle size',
      scalability: '100k+ state updates/sec'
    }
  },
  {
    id: 'ai-code-reviewer',
    title: 'AI-Powered Code Review Assistant',
    description: 'GitHub App that provides intelligent code reviews using GPT-4 and static analysis tools.',
    techStack: ['Next.js', 'OpenAI API', 'GitHub API', 'Vercel', 'ESLint'],
    githubUrl: 'https://github.com/yourusername/ai-reviewer',
    liveUrl: 'https://ai-reviewer.example.com',
    category: 'web',
    challenge: 'Analyzing large pull requests (1000+ lines) and providing actionable feedback within 30 seconds.',
    architecture: 'Next.js API routes with edge functions for webhook handling. Implements chunked code analysis with GPT-4, parallel static analysis with ESLint/TypeScript, and intelligent caching to reduce API costs.',
    codeHighlight: {
      title: 'Intelligent PR Analysis',
      language: 'typescript',
      code: `// Chunk large PRs for efficient analysis
async function analyzePR(files: File[]) {
  const chunks = chunkBySemanticBoundary(files, 500);
  
  const analyses = await Promise.all(
    chunks.map(async (chunk) => {
      const [aiReview, staticAnalysis] = await Promise.all([
        openai.chat.completions.create({
          model: 'gpt-4-turbo',
          messages: [{
            role: 'system',
            content: 'Review for bugs, performance, and best practices'
          }, {
            role: 'user',
            content: formatChunk(chunk)
          }]
        }),
        runStaticAnalysis(chunk)
      ]);
      
      return mergeInsights(aiReview, staticAnalysis);
    })
  );
  
  return aggregateReviews(analyses);
}`
    },
    performance: {
      lighthouse: 97,
      loadTime: '< 20s analysis time',
      scalability: '1000+ PRs/day'
    }
  },
  {
    id: 'distributed-task-queue',
    title: 'Distributed Task Queue System',
    description: 'Redis-based distributed task queue with priority scheduling, retry logic, and monitoring dashboard.',
    techStack: ['Node.js', 'Redis', 'Bull', 'React', 'Docker'],
    githubUrl: 'https://github.com/yourusername/task-queue',
    liveUrl: 'https://task-queue-demo.example.com',
    category: 'fullstack',
    challenge: 'Processing 1M+ background jobs per day with guaranteed delivery and sub-minute failure recovery.',
    architecture: 'Built on Bull queue with Redis as backing store. Implements exponential backoff for retries, dead letter queues for failed jobs, and real-time monitoring with WebSocket dashboard.',
    codeHighlight: {
      title: 'Advanced Queue with Circuit Breaker',
      language: 'typescript',
      code: `// Resilient task processing with circuit breaker pattern
class ResilientQueue {
  private circuitBreaker = new CircuitBreaker({
    threshold: 0.5,
    timeout: 5000
  });
  
  async process(job: Job) {
    if (this.circuitBreaker.isOpen()) {
      await this.queue.pause();
      await this.alertOps('Circuit breaker opened');
      throw new Error('Service unavailable');
    }
    
    try {
      const result = await this.executeWithTimeout(job, 30000);
      this.circuitBreaker.recordSuccess();
      return result;
    } catch (error) {
      this.circuitBreaker.recordFailure();
      throw error;
    }
  }
}`
    },
    performance: {
      lighthouse: 94,
      loadTime: '< 1s dashboard load',
      scalability: '1M+ jobs/day processed'
    }
  }
];
