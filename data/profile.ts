import type { LocalizedString } from '@/lib/types';

export const profile = {
  name: 'Eddie',
  title: {
    en: 'Senior Backend Engineer',
    vi: 'Kỹ sư Backend cao cấp',
  } satisfies LocalizedString,
  company: 'InsightX Co., Ltd',
  location: { en: 'Ho Chi Minh City, VN', vi: 'TP. Hồ Chí Minh, VN' },
  timezone: 'Asia/Ho_Chi_Minh',
  utcLabel: 'UTC+7',
  email: 'ley678445@gmail.com',
  github: 'https://github.com/eddiekhean',
  linkedin: 'https://www.linkedin.com/', // TODO: fill in real profile URL
  yearsExperience: '4+', // TODO: adjust to the real number
  availableForWork: true,
  tagline: {
    en: 'I build payment systems, banking integrations, and the boring-but-critical machinery that keeps money moving correctly: idempotency, reconciliation, crypto protocols, and retry-safe pipelines.',
    vi: 'Tôi xây dựng hệ thống thanh toán, tích hợp ngân hàng và những bộ máy "âm thầm nhưng sống còn" giúp dòng tiền chạy đúng: idempotency, đối soát, giao thức mã hoá và pipeline an toàn khi retry.',
  } satisfies LocalizedString,
  bio: [
    {
      en: 'I am a backend engineer based in Ho Chi Minh City, currently building banking and payment systems at InsightX. My recent work centers on a production banking portal for Porsche Vietnam dealer operations: three real Vietnamese banking integrations (VietinBank, Vietcombank/NganLuong, SePay), a multi-strategy reconciliation engine, and a security posture that treats the DMZ as hostile.',
      vi: 'Tôi là kỹ sư backend tại TP. Hồ Chí Minh, hiện xây dựng các hệ thống ngân hàng và thanh toán tại InsightX. Công việc gần đây của tôi xoay quanh một cổng ngân hàng nội bộ phục vụ vận hành đại lý Porsche Việt Nam: ba tích hợp ngân hàng thực tế (VietinBank, Vietcombank/NganLuong, SePay), một engine đối soát đa chiến lược và tư duy bảo mật coi DMZ là vùng không tin cậy.',
    },
    {
      en: 'Before that I built a Go platform for blockchain-notarized IP registration — Kafka worker pipelines, non-custodial Ethereum transaction flows, and a JWT layer that defends against algorithm-confusion attacks. I also build AI tooling for my own workflow: a local-first MCP server that indexes whole codebases into hybrid keyword + vector search with exact path:line citations.',
      vi: 'Trước đó tôi xây dựng một nền tảng Go cho việc đăng ký sở hữu trí tuệ công chứng trên blockchain — pipeline worker Kafka, luồng giao dịch Ethereum non-custodial, và một lớp JWT chống tấn công algorithm-confusion. Tôi cũng tự xây công cụ AI cho quy trình làm việc của mình: một MCP server local-first đánh chỉ mục toàn bộ codebase thành tìm kiếm lai keyword + vector với trích dẫn path:line chính xác.',
    },
    {
      en: 'I care about whole-lifecycle ownership: reading ambiguous bank specifications, writing design docs with decision tables, modeling the domain, shipping the code with hundreds of tests, automating the deployment, and writing the bilingual runbook someone will need at 2 AM.',
      vi: 'Tôi coi trọng việc sở hữu trọn vòng đời sản phẩm: đọc những bản spec ngân hàng mơ hồ, viết tài liệu thiết kế với bảng quyết định, mô hình hoá domain, giao code kèm hàng trăm test, tự động hoá triển khai, và viết runbook song ngữ mà ai đó sẽ cần lúc 2 giờ sáng.',
    },
  ] satisfies LocalizedString[],
  facts: [
    {
      label: { en: 'Focus', vi: 'Chuyên môn' },
      value: {
        en: 'Payments, banking integrations, distributed systems',
        vi: 'Thanh toán, tích hợp ngân hàng, hệ phân tán',
      },
    },
    {
      label: { en: 'Currently', vi: 'Hiện tại' },
      value: { en: 'InsightX Co., Ltd — banking systems', vi: 'Công ty TNHH InsightX — hệ thống ngân hàng' },
    },
    {
      label: { en: 'Languages', vi: 'Ngôn ngữ' },
      value: { en: 'Vietnamese (native), English', vi: 'Tiếng Việt (bản ngữ), Tiếng Anh' },
    },
    {
      label: { en: 'Stack of choice', vi: 'Stack ưa thích' },
      value: { en: '.NET · Go · SQL Server · Kafka', vi: '.NET · Go · SQL Server · Kafka' },
    },
  ],
  lookingFor: {
    en: 'I am open to senior backend / platform roles in fintech, payments, or any domain where correctness under failure actually matters.',
    vi: 'Tôi sẵn sàng cho các vị trí senior backend / platform trong fintech, thanh toán, hoặc bất kỳ lĩnh vực nào mà tính đúng đắn khi hệ thống gặp sự cố thực sự quan trọng.',
  } satisfies LocalizedString,
};
