export interface Project {
    name: string;
    shortDescription: string;
    date: string;
    description: string;

    techStack: string[];

    private?: boolean;
    featured?: boolean;

    imageUrl?: string | null;
    learnedThing?: string[];
    hardThing?: string[];
    githubUrl?: string | null;
}

export const projects: Project[] = [
    {
      name: "loco-protocol-rs",
      private: true,
      featured: true,
      shortDescription: "카카오톡의 LOCO 메시징 프로토콜을 분석하고 Rust로 재구현하는 프로젝트",
      description: "카카오톡 클라이언트의 구조를 분석해 LOCO 메시징 프로토콜의 동작을 살펴보고, 분석 결과를 바탕으로 Rust 구현체를 만들고 있습니다.",
      date: "2026-08-19 ~",
      imageUrl: "/projects/loco-protocol.png",
      techStack: ["Reversing", "Static Analysis", "Rust"]
    },
    {
      name: "RabbiTTY",
      featured: true,
      shortDescription: "탭, 화면 분할, SSH 세션을 지원하는 크로스플랫폼 터미널",
      description: "Rust와 WGSL로 만든 macOS·Linux·Windows용 터미널 에뮬레이터입니다. 탭 하나에서 터미널을 여러 패널로 나눌 수 있고, 자주 접속하는 SSH 세션과 사용자 테마를 관리할 수 있습니다.",
      date: "2025-12 ~",
      imageUrl: "/projects/rabbitty.jpg",
      techStack: ["Rust", "WGSL"],
      githubUrl: "https://github.com/wHoIsDReAmer/RabbiTTY"
    },
    {
      name: "flow-wallet",
      shortDescription: "니모닉과 계층적 키 파생을 다루는 Rust 지갑 SDK",
      description: "계층적 결정론적(HD) 지갑을 Rust 애플리케이션에 통합하기 위한 라이브러리입니다. 하나의 시드에서 여러 키를 파생하는 작업과 니모닉 처리를 다룹니다.",
      date: "2026-01 ~ 2026-06",
      techStack: ["Rust", "HD Wallet"],
      githubUrl: "https://github.com/wHoIsDReAmer/flow-wallet"
    },
    {
        name: "전자상거래 서비스",
        private: true,
        shortDescription: "Go 백엔드와 Vue 백오피스를 구축한 외주 프로젝트",
        description: "외주로 전자상거래 서비스의 Go 백엔드와 Vue 백오피스를 구축했습니다. 백엔드는 계층별로 책임을 나눴고, 코드가 커지면서 의존성을 한 구조체에 모아 관리하던 방식의 한계를 경험했습니다.",
        date: "2024-05 ~ 2024-09",
        // imageUrl: "https://blog.kakaocdn.net/dn/YwNMz/btqNIGN5KFZ/bOZVfObi8uSjxF6smcK0D0/img.jpg",
        imageUrl: null,
        techStack: ["Go", "GraphQL(gqlgen)", "Fiber", "PostgreSQL", "Redis", "SQS", "Vue", "Github Actions", "AWS Fargate", "AWS ECS"],

        learnedThing: [
            "프로젝트가 진행됨에 따라 잦은 리팩토링으로 초기에 아키텍처를 잘 설계하는 것이 중요하다는 것을 배웠습니다.",
            "Terraform으로 배포하는 방법에 대해 배웠습니다.",
            "Github Actions로 효율적인 CI/CD 파이프라인을 구축하는 방법에 대해 배웠습니다.",
            "Go의 표준 프로젝트 설계에 대해 고민해보는 시간을 가졌습니다.",
        ],
        hardThing: [
            "잦은 리팩토링으로 구조 최적화가 어려웠습니다.",
            "위와 같은 이유로 DI의 중요성에 대해 알게 되었습니다. 초기에 AppState 구조체를 만들어 관리하다보니 비대해져 관리가 어려웠습니다.",
            "백오피스 프론트엔드를 어떻게 구축할지 고민이 있었습니다.",
        ],
        githubUrl: null
    },
    {
        name: "실시간 스포츠 경기 제공 API",
        private: true,
        shortDescription: "Kafka로 경기 업데이트를 처리하고 DynamoDB에 저장한 API",
        description: "실시간 스포츠 경기 정보를 제공하는 개인 프로젝트입니다. Kafka를 사용해 경기 업데이트를 처리하고 DynamoDB에 경기 데이터를 저장했습니다. 복잡한 로직을 지원하는 과정에서 데이터 접근 방식과 저장 구조를 재검토했습니다.",
        date: "2024-01 ~ 2024-04",
        imageUrl: null,
        techStack: ["Java", "Rust", "MSK(Amazon Managed Streaming for Kafka)", "DynamoDB", "Github Actions", "AWS Fargate", "AWS ECS", "gRPC"],
        learnedThing: [
            "NoSQL인 DynamoDB를 사용해보면서 비정형 데이터를 어떻게 저장할 수 있는지 배웠습니다.",
            "실시간 처리를 위해 카프카를 사용해보면서 실시간 처리를 위한 카프카에 대해 어떻게 설계할 수 있는지 배웠습니다.",
        ],
        hardThing: [
            "DynamoDB에서 복잡한 비즈니스 로직을 처리하기 어려워 수많은 리팩토링을 진행했습니다.",
        ],
        githubUrl: null
    },
    {
        name: "File Binder (Only Windows)",
        shortDescription: "여러 파일을 한 실행 파일에 묶어 배포하는 프로그램",
        description: "여러 파일을 하나의 실행 파일로 묶어 배포하는 Windows용 PoC입니다. Rust와 Windows API를 사용하며, 여러 파일을 담을 바이너리 형식을 설계하는 데 초점을 맞췄습니다.",

        date: "2023-03-24",
        imageUrl: "/projects/binder.png",

        techStack: ["Rust", "Windows API"],
        learnedThing: [
            "바이너리의 특성을 이해하고 그 특성을 이용하여 파일을 묶는 방법을 배웠습니다.",
        ],
        hardThing: [
            "어떤 포맷 가능한 바이너리 구조를 사용할지 고민이 있었습니다.",
        ],

        githubUrl: 'https://github.com/wHoIsDReAmer/any-file-binder'
    },
    {
        name: "Rurat",
        shortDescription: "Rust로 원격 접근 트로이목마의 동작을 살펴본 PoC",
        date: "2022-07-01",
        description: "원격 접근 트로이목마(RAT)의 기본 동작을 공부하기 위해 만든 실험용 프로젝트입니다. Rust에서 네트워크 통신과 비동기 상태를 다루며 소유권과 메모리 안전성을 익혔습니다.",
        imageUrl: null,
        techStack: ["Rust", "egui"],
        learnedThing: [
            "통신 시 암호화 방법에 대해 배웠습니다.",
            "트로이목마의 기본적인 동작에 대해 배웠습니다."
        ],
        hardThing: [
            "통신 프로토콜을 짤 때 헤더와 푸터를 어떻게 처리할지 고민이 있었습니다.",
            "동시성 프로그래밍이 어려웠습니다. 특히 async 클로저에서 변수들을 어떻게 move해야 하는지 고민이 있었습니다..",
            "메모리 안전성을 유지하면서 프로그램을 작성하는 것이 어려웠습니다."
        ],
        githubUrl: "https://github.com/wHoIsDReAmer/rurat"
    },
]
