'use client'

import { useState } from 'react'

interface PricingItem {
  name: string
  price: string
  period: string
  type: string
  features: string[]
  badge?: string
}

interface PricingData {
  coding: PricingItem[]
  ai: PricingItem[]
  creative: PricingItem[]
  storage: PricingItem[]
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')

  const pricingData: PricingData = {
    coding: [
      { name: 'Cursor Pro', price: '230k', period: '1 tháng', type: 'chính chủ', features: ['AI code completion', 'Chat với codebase', 'Unlimited suggestions'] },
      { name: 'Cursor Pro+', price: '680k', period: '1 tháng', type: 'chính chủ', features: ['Tất cả tính năng Pro', 'Priority support', 'Advanced models'] },
      { name: 'Microsoft 365 + Copilot', price: '150k', period: '1 năm', type: 'chính chủ', badge: 'HOT', features: ['GitHub Copilot', '1TB OneDrive', 'Office suite đầy đủ'] },
      { name: 'Jetbrains Edu', price: '80k', period: '1 năm', type: 'chính chủ', features: ['All IDEs', 'Premium plugins', 'Educational license'] },
      { name: 'Figma Edu', price: '60k', period: '1 năm', type: 'chính chủ', features: ['Unlimited files', 'Version history', 'Team collaboration'] },
    ],
    ai: [
      { name: 'ChatGPT Pro', price: '3.2tr', period: '1 tháng', type: 'cấp', badge: 'BHF', features: ['GPT-4 unlimited', 'Priority access', 'Advanced tools'] },
      { name: 'ChatGPT Team (Model Pro)', price: '50k', period: '1 tháng', type: 'chính chủ', badge: 'BHF', features: ['Team workspace', 'Admin controls', 'Pro models'] },
      { name: 'ChatGPT Plus', price: '50k', period: '1 tháng', type: 'cấp', features: ['GPT-4 access', 'Faster response', 'Priority queue'] },
      { name: 'Gemini Ultra 30TB', price: '400k-500k', period: '1 tháng', type: 'chính chủ', badge: 'HOT', features: ['30TB Drive', 'Gemini Ultra', 'Antigravity', 'Veo 3 credits'] },
      { name: 'Gemini Ultra 30TB', price: '1.8tr', period: '1 năm', type: 'chính chủ', features: ['30TB Drive', 'Gemini Ultra', 'Antigravity', '6k Veo credits/tháng'] },
      { name: 'Perplexity Pro', price: '50k/200k', period: '1 năm', type: 'kbh/bhf', features: ['Unlimited search', 'Pro models', 'Advanced features'] },
      { name: 'Grok 4', price: '220k', period: '1 tháng', type: 'chính chủ', badge: 'BHF', features: ['X.ai access', 'Real-time data', 'Advanced reasoning'] },
    ],
    creative: [
      { name: 'Canva Edu', price: '40k', period: '1 năm', type: 'chính chủ', features: ['Premium templates', 'Brand kit', 'Unlimited storage'] },
      { name: 'Canva Pro', price: '110k', period: '1 năm', type: 'chính chủ', features: ['All Pro features', 'Background remover', 'Magic tools'] },
      { name: 'CapCut Pro', price: '30k', period: '1 tháng', type: 'chính chủ', features: ['4K export', 'Premium effects', 'No watermark'] },
      { name: 'Veo Ultra 25k credits', price: '25k', period: 'once', type: 'cấp', features: ['AI video generation', 'High quality', 'Fast rendering'] },
      { name: 'Veo Ultra 45k credits + Gemini Ultra', price: '50k', period: 'once', type: 'cấp', badge: 'BHF', features: ['45k video credits', 'Gemini Ultra access', 'Premium features'] },
    ],
    storage: [
      { name: 'Google One 2TB + Gemini Pro', price: '150k', period: '1 năm', type: 'chính chủ', features: ['2TB storage', 'Gemini Pro slot', 'Google services'] },
      { name: 'Google One 2TB Family (5 slot)', price: '450k', period: '1 năm', type: 'family', features: ['2TB shared', '5 members', 'Gemini Pro all slots'] },
      { name: 'Google One 5TB Family', price: '600k', period: '1 năm', type: 'family', features: ['5TB shared', '5 members', 'Gemini Pro all slots'] },
      { name: 'Google One 30TB Family', price: '2.8tr', period: '1 năm', type: 'family', features: ['30TB shared', '5 members', 'Gemini Pro all slots'] },
    ],
  }

  const allPricing = [...pricingData.coding, ...pricingData.ai, ...pricingData.creative, ...pricingData.storage]

  const filteredPricing = activeCategory === 'all' 
    ? allPricing 
    : pricingData[activeCategory as keyof typeof pricingData]

  return (
    <div className="min-h-screen bg-darker">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg">
        <div className="absolute inset-0 grid-bg"></div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-dark/50 border border-primary/20 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-sm text-text-dim">500+ developers đang sử dụng</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              Code Smarter,<br />
              <span className="gradient-text">Ship Faster</span>
            </h1>
            
            <p className="text-xl text-text-dim mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Truy cập không giới hạn vào hệ sinh thái AI tools hàng đầu - từ coding assistants đến creative tools. 
              <span className="text-primary"> Giá dành riêng cho developers Việt Nam.</span>
            </p>

            <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <a href="#pricing" className="px-8 py-4 bg-primary text-dark font-semibold rounded-lg hover:bg-primary-dark transition-all glow hover:scale-105">
                Xem Bảng Giá
              </a>
              <a href="#contact" className="px-8 py-4 bg-dark border border-primary/30 text-text font-semibold rounded-lg hover:border-primary transition-all hover:scale-105">
                Tư Vấn Miễn Phí
              </a>
            </div>

            {/* Trust elements */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              {['✓ Chính chủ & Family', '✓ Bảo hành đầy đủ', '✓ Hỗ trợ 24/7', '✓ Thanh toán VN'].map((item, i) => (
                <div key={i} className="bg-dark/30 border border-border rounded-lg p-4 backdrop-blur-sm">
                  <span className="text-sm text-text-dim">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              Bạn có đang gặp <span className="gradient-text">những vấn đề này?</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: '💸', title: 'Chi phí quá cao', desc: 'GPT Pro $20/tháng, Cursor $20-40/tháng...' },
                { icon: '🔄', title: 'Quản lý phức tạp', desc: 'Phải theo dõi nhiều subscription riêng lẻ' },
                { icon: '🚫', title: 'Không truy cập được', desc: 'Các tool mới nhất (Gemini Ultra, Veo...)' },
                { icon: '💳', title: 'Thanh toán khó khăn', desc: 'Không có thẻ Visa/Mastercard quốc tế' },
              ].map((item, i) => (
                <div key={i} className="bg-darker border border-border rounded-xl p-6 hover:border-primary/50 transition-all group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-text-dim">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-darker relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Một subscription,<br />
              <span className="gradient-text">Unlimited Possibilities</span>
            </h2>
            <p className="text-xl text-text-dim mb-12">
              Truy cập toàn bộ AI ecosystem với một lần thanh toán duy nhất
            </p>

            <div className="grid md:grid-cols-3 gap-6 text-left">
              {[
                { title: 'AI Coding', tools: ['Cursor', 'Copilot', 'Jetbrains'], icon: '⚡' },
                { title: 'AI Chat & Research', tools: ['ChatGPT', 'Claude', 'Gemini', 'Grok'], icon: '🤖' },
                { title: 'Creative Tools', tools: ['Canva', 'CapCut', 'Runway', 'Veo'], icon: '🎨' },
              ].map((category, i) => (
                <div key={i} className="bg-dark border border-border rounded-xl p-6 hover:border-primary/50 transition-all">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.tools.map((tool, j) => (
                      <li key={j} className="text-text-dim flex items-center gap-2">
                        <span className="text-primary">→</span> {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-dark relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              <span className="gradient-text">Bảng Giá</span> Chi Tiết
            </h2>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {[
                { id: 'all', name: 'Tất cả', icon: '🌟' },
                { id: 'coding', name: 'Coding & Dev', icon: '⚡' },
                { id: 'ai', name: 'AI Chat', icon: '🤖' },
                { id: 'creative', name: 'Creative', icon: '🎨' },
                { id: 'storage', name: 'Storage', icon: '💾' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeCategory === cat.id
                      ? 'bg-primary text-dark glow'
                      : 'bg-darker border border-border text-text-dim hover:border-primary/50'
                  }`}
                >
                  <span className="mr-2">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPricing.map((item, i) => (
                <div key={i} className="bg-darker border border-border rounded-xl p-6 hover:border-primary/50 transition-all group relative overflow-hidden">
                  {item.badge && (
                    <div className="absolute top-4 right-4 bg-primary text-dark text-xs font-bold px-3 py-1 rounded-full">
                      {item.badge}
                    </div>
                  )}
                  
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                  
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold gradient-text">{item.price}</span>
                    <span className="text-text-dim">/ {item.period}</span>
                  </div>

                  <div className="mb-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      item.type === 'chính chủ' ? 'bg-primary/20 text-primary' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {item.type}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {item.features.map((feature, j) => (
                      <li key={j} className="text-sm text-text-dim flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a href="#contact" className="block w-full text-center px-4 py-3 bg-dark border border-primary/30 rounded-lg hover:bg-primary hover:text-dark transition-all font-medium">
                    Đặt mua ngay
                  </a>
                </div>
              ))}
            </div>

            {/* Additional Tools */}
            <div className="mt-12 bg-darker border border-border rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4">Các công cụ khác</h3>
              <p className="text-text-dim mb-4">
                Higgsfield, Kling, Warp, Leonardo, Framer, Runway, Hailuo, OpenArt, Remaker, Manus, Suno, Heygen, 
                Genspark, Runninghub, Opusclip, z.ai, Flora AI, Vidu, Gamma, Make, Mapify, Consensus, kits.ai, 
                và nhiều app khác...
              </p>
              <a href="#contact" className="inline-block px-6 py-3 bg-primary text-dark rounded-lg font-medium hover:bg-primary-dark transition-all">
                Inbox để check giá
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-darker relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              Cách thức <span className="gradient-text">hoạt động</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Chọn gói phù hợp', desc: 'Tư vấn miễn phí qua chat hoặc xem bảng giá' },
                { step: '02', title: 'Thanh toán & Nhận', desc: 'Chuyển khoản nội địa, nhận ngay trong 30 phút' },
                { step: '03', title: 'Verify & Sử dụng', desc: 'Check mail → Login → Add family (nếu cần)' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-6xl font-bold gradient-text mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-text-dim">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              <span className="gradient-text">FAQ</span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'Sự khác biệt giữa "Chính chủ" và "Cấp/Family"?',
                  a: '<strong>Chính chủ:</strong> Bạn có full quyền, có thể đổi password, quản lý hoàn toàn.<br><strong>Cấp/Family:</strong> Được add vào family plan của chủ tài khoản, dùng đầy đủ tính năng nhưng không đổi được password.'
                },
                {
                  q: 'Tài khoản có bị khóa không?',
                  a: 'Không. Tất cả tài khoản đều chính chủ hoặc chia sẻ hợp pháp qua family plan. Có bảo hành đầy đủ (BHF).'
                },
                {
                  q: 'BHF là gì?',
                  a: 'BHF = Bảo hành full. Nếu có vấn đề gì, được đổi/hoàn tiền 100%.'
                },
                {
                  q: 'Thanh toán như thế nào?',
                  a: 'Chuyển khoản ngân hàng nội địa (VCB, Techcombank, Momo...). Nhận access trong 30 phút.'
                },
                {
                  q: 'Tôi nên chọn gói nào?',
                  a: '<strong>Developer thuần:</strong> Cursor + ChatGPT Plus/Pro + Perplexity<br><strong>AI Builder:</strong> Gemini Ultra package (full ecosystem)<br><strong>Fullstack Creator:</strong> Combo Gemini Ultra + Canva + Creative tools'
                },
                {
                  q: 'Có thể dùng bao nhiêu thiết bị?',
                  a: 'Tùy từng service, thường cho phép 2-5 thiết bị đồng thời.'
                },
                {
                  q: 'Làm sao để verify tài khoản trước khi mua?',
                  a: 'Check mail → Đăng nhập Antigravity để test. Nếu login được nghĩa là slot còn active.'
                },
                {
                  q: 'Có support không?',
                  a: 'Có. Hỗ trợ qua Telegram/Zalo 24/7.'
                },
              ].map((faq, i) => (
                <details key={i} className="bg-darker border border-border rounded-xl p-6 group">
                  <summary className="font-semibold text-lg cursor-pointer list-none flex justify-between items-center">
                    <span>{faq.q}</span>
                    <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="mt-4 text-text-dim" dangerouslySetInnerHTML={{ __html: faq.a }} />
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-darker relative overflow-hidden noise-bg">
        <div className="absolute inset-0 grid-bg opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Sẵn sàng <span className="gradient-text">nâng cấp workflow?</span>
            </h2>
            <p className="text-xl text-text-dim mb-8">
              Tham gia cùng 500+ developers đang code smarter với AI tools
            </p>
            
            <div className="bg-dark border border-primary/30 rounded-2xl p-8 glow">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-left">
                  <span className="text-2xl">📱</span>
                  <div>
                    <div className="font-semibold">Telegram / Zalo</div>
                    <div className="text-text-dim">Inbox để tư vấn và đặt mua</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-text-dim">your-email@example.com</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-sm text-text-dim">
                  ⚠️ <strong>Lưu ý:</strong> Check mail trước → Đăng nhập Antigravity để verify → Add family
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-darker border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-xl mb-4 gradient-text">AI Tools VN</h3>
                <p className="text-text-dim text-sm">
                  Premium AI tools subscription dành riêng cho developers Việt Nam
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Sản phẩm</h4>
                <ul className="space-y-2 text-sm text-text-dim">
                  <li><a href="#pricing" className="hover:text-primary transition-colors">Bảng giá</a></li>
                  <li><a href="#pricing" className="hover:text-primary transition-colors">Coding Tools</a></li>
                  <li><a href="#pricing" className="hover:text-primary transition-colors">AI Chat</a></li>
                  <li><a href="#pricing" className="hover:text-primary transition-colors">Creative Suite</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Hỗ trợ</h4>
                <ul className="space-y-2 text-sm text-text-dim">
                  <li><a href="#contact" className="hover:text-primary transition-colors">Liên hệ</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Hướng dẫn</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Chính sách</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Theo dõi</h4>
                <ul className="space-y-2 text-sm text-text-dim">
                  <li><a href="#" className="hover:text-primary transition-colors">Telegram</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Zalo</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-border pt-8 text-center text-sm text-text-dim">
              <p>© 2026 AI Tools VN. Made with ❤️ for Vietnamese Developers</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
