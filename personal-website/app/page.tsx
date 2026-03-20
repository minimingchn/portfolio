export default function Home() {
  const skills = [
    { category: '前端', items: ['React', 'Vue', 'TypeScript', 'Tailwind CSS', 'Next.js'] },
    { category: '后端', items: ['Node.js', 'Python', 'Java', 'Express', 'FastAPI'] },
    { category: '数据库', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite', 'Redis'] },
    { category: '其他', items: ['微信小程序', 'Docker', 'Git', 'Linux', 'RESTful API'] },
  ]

  const services = [
    {
      title: '企业官网/落地页',
      desc: '响应式设计，SEO 优化，快速交付',
      time: '3-7 天',
      price: '3k-15k',
    },
    {
      title: '微信小程序',
      desc: '电商、餐饮、工具类小程序',
      time: '1-3 周',
      price: '5k-20k',
    },
    {
      title: '数据爬虫/自动化',
      desc: '数据采集、自动化脚本、API 对接',
      time: '3-7 天',
      price: '2k-10k',
    },
    {
      title: '管理系统/后台',
      desc: 'CRM、ERP、数据看板、权限管理',
      time: '2-4 周',
      price: '10k-50k',
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            你好，我是<span className="text-blue-600">全栈开发者</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            专注提供高质量的全栈开发服务，从概念到交付，一站式解决方案
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              联系我
            </a>
            <a
              href="#projects"
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              查看作品
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">技术栈</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-4 text-gray-900">{skill.category}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-gray-600 flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">服务项目</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">周期：{service.time}</span>
                  <span className="text-green-600 font-medium">¥{service.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">作品展示</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-2">JSON 格式化工具</h3>
              <p className="text-gray-600 text-sm mb-4">在线 JSON 格式化、验证、压缩工具</p>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">React</span>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-2">待办事项应用</h3>
              <p className="text-gray-600 text-sm mb-4">全栈 Todo 应用，支持增删改查</p>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">React + Node</span>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-2">更多作品</h3>
              <p className="text-gray-600 text-sm mb-4">持续更新中...</p>
              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Coming Soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">联系我</h2>
            <p className="text-gray-600 mb-8">
              有项目需求？欢迎随时联系，首单优惠！
            </p>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500 mb-1">微信/电话</p>
                <p className="text-lg font-medium">请替换为你的联系方式</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500 mb-1">邮箱</p>
                <p className="text-lg font-medium">your.email@example.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2026 全栈开发者作品集。All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
