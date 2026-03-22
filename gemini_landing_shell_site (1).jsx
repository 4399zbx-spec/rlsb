export default function GeminiLandingPage() {
  const stats = [
    { label: "服务方案", value: "3个月", hint: "家庭组直充" },
    { label: "核心权益", value: "6项+", hint: "模型/创作/存储" },
    { label: "处理方式", value: "人工协助", hint: "流程清晰" },
    { label: "账号模式", value: "自有账号", hint: "使用更直观" },
  ];

  const modules = [
    {
      title: "权益总览",
      desc: "把模型、创作、效率与存储类权益做成统一卡片，用户进入页面后先看懂，再决定是否咨询。",
      tag: "Overview",
    },
    {
      title: "适合人群",
      desc: "针对资格失效、不会自行开通、想直接稳定使用的人群，减少无效沟通。",
      tag: "Audience",
    },
    {
      title: "开通流程",
      desc: "把咨询、确认、安排、完成、售后解释成标准步骤，形成流程感与平台感。",
      tag: "Workflow",
    },
    {
      title: "常见问题",
      desc: "把核心疑问集中前置，提高信任感，也降低客服反复解释成本。",
      tag: "FAQ",
    },
  ];

  const benefits = [
    "Gemini Advanced / 高级模型体验",
    "Thinking 深度推理能力",
    "图片生成相关权益",
    "视频生成相关权益",
    "NotebookLM 效率工具",
    "2TB Google One 空间",
  ];

  const steps = [
    "联系咨询，确认你的账号情况与需求",
    "沟通价格、周期、注意事项与处理方式",
    "按流程安排开通",
    "处理完成后，你登录自己的账号使用",
    "后续按页面说明与实际规则提供售后支持",
  ];

  const faqs = [
    {
      q: "这是开到我自己的账号吗？",
      a: "是，当前页面展示的是“自己账号使用”的服务介绍，具体操作以沟通确认为准。",
    },
    {
      q: "多久可以处理？",
      a: "建议写为按排单顺序处理，以实时咨询答复为准，这样更稳。",
    },
    {
      q: "这个页面是官网吗？",
      a: "这是一个独立展示页，用来说明方案、权益与流程，方便用户先看懂再咨询。",
    },
    {
      q: "页面展示的权益都能用吗？",
      a: "正式上线前，建议你按自己实际服务能力逐条核对，保留真实可交付内容。",
    },
    {
      q: "如何联系下单？",
      a: "按钮可替换成你的客服链接、商品页、表单页或其他成交入口。",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b1020] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-white/10 bg-[#0a0f1d] xl:block">
          <div className="border-b border-white/10 px-6 py-6">
            <div className="text-2xl font-bold tracking-wide">AIGMAIL</div>
            <div className="mt-1 text-xs text-white/45">Service Console UI</div>
          </div>

          <nav className="px-4 py-6">
            <div className="mb-3 px-3 text-xs uppercase tracking-[0.2em] text-white/30">Navigation</div>
            <div className="space-y-2">
              {[
                "控制台首页",
                "方案总览",
                "权益说明",
                "处理流程",
                "常见问题",
                "联系入口",
              ].map((item, idx) => (
                <a
                  key={item}
                  href={idx === 0 ? "#top" : idx === 1 ? "#modules" : idx === 2 ? "#benefits" : idx === 3 ? "#steps" : idx === 4 ? "#faq" : "#contact"}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${idx === 0 ? "bg-indigo-500/15 text-indigo-200 border border-indigo-400/20" : "text-white/65 hover:bg-white/5 hover:text-white"}`}
                >
                  <span>{item}</span>
                  <span className="text-xs text-white/30">0{idx + 1}</span>
                </a>
              ))}
            </div>
          </nav>

          <div className="px-4 pb-6 pt-2">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-white/40">当前展示方案</div>
              <div className="mt-2 text-lg font-semibold">3个月家庭组</div>
              <div className="mt-2 text-sm leading-6 text-white/55">这里后面可以改成价格卡、活动卡或客服二维码区域。</div>
            </div>
          </div>
        </aside>

        <main className="flex-1" id="top">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b1020]/85 backdrop-blur">
            <div className="flex items-center justify-between px-6 py-4 md:px-8">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/35">Dashboard</div>
                <div className="mt-1 text-xl font-semibold md:text-2xl">Gemini 服务展示控制台</div>
              </div>
              <div className="flex items-center gap-3">
                <a href="#contact" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10">联系咨询</a>
                <a href="#benefits" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-[#0b1020]">查看权益</a>
              </div>
            </div>
          </header>

          <section className="relative overflow-hidden px-6 py-8 md:px-8 md:py-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_26%),radial-gradient(circle_at_left,rgba(56,189,248,0.14),transparent_24%)]" />
            <div className="relative grid gap-6 2xl:grid-cols-[1.4fr_0.9fr]">
              <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl md:p-8">
                <div className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  平台化展示风格｜独立前端套壳页
                </div>
                <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
                  Gemini 3个月家庭组直充
                  <span className="mt-2 block text-white/70">把卖货页做成更像后台系统首页的感觉</span>
                </h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
                  这个版本不走复杂后端，只把视觉做得更像平台控制台。用户进入页面后，会先看到概览、统计卡、功能模块、流程与答疑，整体观感更专业，也更适合做独立展示页。
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {stats.map((item) => (
                    <div key={item.label} className="rounded-[22px] border border-white/10 bg-[#11182c] p-4">
                      <div className="text-xs text-white/40">{item.label}</div>
                      <div className="mt-2 text-2xl font-bold">{item.value}</div>
                      <div className="mt-1 text-xs text-white/45">{item.hint}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-[#10172a] p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-white/35">System Preview</div>
                    <div className="mt-1 text-xl font-semibold">服务概览面板</div>
                  </div>
                  <div className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-200">Online</div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">当前方案</div>
                      <div className="text-xs text-emerald-300">Active</div>
                    </div>
                    <div className="mt-3 text-2xl font-bold">Gemini 3个月</div>
                    <div className="mt-2 text-sm text-white/55">自己账号使用 · 页面说明清晰 · 适合咨询成交</div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {benefits.slice(0, 4).map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-[#0d1426] p-4">
                        <div className="text-sm font-medium">{item}</div>
                        <div className="mt-2 text-xs leading-6 text-white/45">适合做成右侧系统卡片展示。</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="modules" className="px-6 py-8 md:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/35">Modules</div>
                <h2 className="mt-2 text-2xl font-bold md:text-3xl">核心功能模块</h2>
              </div>
              <div className="text-sm text-white/40">页面负责展示，原有成交方式不变</div>
            </div>

            <div className="grid gap-5 xl:grid-cols-2 2xl:grid-cols-4">
              {modules.map((item) => (
                <div key={item.title} className="rounded-[26px] border border-white/10 bg-white/[0.04] p-6">
                  <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50">{item.tag}</div>
                  <div className="mt-4 text-xl font-semibold">{item.title}</div>
                  <div className="mt-3 text-sm leading-7 text-white/60">{item.desc}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="benefits" className="px-6 py-8 md:px-8">
            <div className="rounded-[30px] border border-white/10 bg-[#0f1629] p-6 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/35">Benefits</div>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">权益展示区</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">把复杂内容拆成独立信息块，像系统后台中的功能卡片一样排列，更利于阅读。</p>
                </div>
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">可替换为价格说明 / 商品截图 / 活动信息</div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {benefits.map((item, idx) => (
                  <div key={item} className="rounded-[22px] border border-white/10 bg-[#0b1020] p-5">
                    <div className="text-xs text-white/35">ITEM 0{idx + 1}</div>
                    <div className="mt-2 text-base font-semibold">{item}</div>
                    <div className="mt-2 text-sm leading-6 text-white/50">这里继续补一句你的实际说明，尽量短一点。</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="steps" className="px-6 py-8 md:px-8">
            <div className="grid gap-6 2xl:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-8">
                <div className="text-xs uppercase tracking-[0.2em] text-white/35">Workflow</div>
                <h2 className="mt-2 text-2xl font-bold md:text-3xl">处理流程</h2>
                <p className="mt-4 text-sm leading-7 text-white/60">把原本聊天里说的步骤，做成流程模块，会更像平台服务页面。</p>
              </div>

              <div className="space-y-4">
                {steps.map((item, idx) => (
                  <div key={item} className="rounded-[24px] border border-white/10 bg-[#10172a] p-5 md:p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-sm font-semibold">STEP {idx + 1}</div>
                      <div className="h-px flex-1 bg-white/10" />
                      <div className="text-xs text-white/35">PROCESS</div>
                    </div>
                    <div className="mt-3 text-sm leading-7 text-white/65">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="faq" className="px-6 py-8 md:px-8">
            <div className="rounded-[30px] border border-white/10 bg-[#0f1629] p-6 md:p-8">
              <div className="text-xs uppercase tracking-[0.2em] text-white/35">Support</div>
              <h2 className="mt-2 text-2xl font-bold md:text-3xl">常见问题</h2>
              <div className="mt-8 space-y-4">
                {faqs.map((item) => (
                  <div key={item.q} className="rounded-[22px] border border-white/10 bg-[#0b1020] p-5">
                    <div className="text-lg font-semibold">{item.q}</div>
                    <div className="mt-3 text-sm leading-7 text-white/60">{item.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="px-6 py-8 pb-10 md:px-8 md:pb-12">
            <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-indigo-500/10 to-cyan-400/10 p-6 shadow-2xl md:p-8">
              <div className="grid gap-6 md:grid-cols-2 md:items-center">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/35">Contact</div>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">将这里替换成你的实际成交入口</h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">比如微信、TG、店铺链接、表单、下单按钮。这个区块就是页面的最后转化区域。</p>
                </div>
                <div className="flex flex-wrap gap-4 md:justify-end">
                  <a href="#" className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-[#0b1020]">联系咨询</a>
                  <a href="#" className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white">查看价格</a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
