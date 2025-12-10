import React, { useEffect, useRef } from 'react';

const About: React.FC = () => {
  const fadeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeRefs.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-white border-b border-border px-4 md:px-8 py-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">关于我们</h1>
          <nav className="flex items-center space-x-2 mt-2">
            <span className="text-text-muted text-sm">首页</span>
            <i className="fas fa-chevron-right text-text-muted text-xs"></i>
            <span className="text-text-primary text-sm">关于我们</span>
          </nav>
        </div>
      </div>

      {/* Company Intro */}
      <section className="py-12 md:py-16 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div 
              ref={addToRefs} 
              className="w-full md:w-1/2 opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <div className="inline-block px-3 py-1 bg-primary/5 text-primary text-sm font-medium rounded-full mb-4">我们的使命</div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6 leading-tight">AIGC时尚设计<br/>创作与交易平台</h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                风尚集是一家专注于AIGC时尚设计的创新平台，致力于连接全球设计师、品牌和消费者，通过人工智能技术赋能时尚产业，
                打造从设计到交易的全链路生态系统。
              </p>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                我们相信科技与艺术的完美结合能够引领时尚产业的未来发展。自成立以来，我们已服务超过10,000名设计师和500家时尚品牌。
              </p>
              <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-gray-800 transition-colors">
                了解更多
              </button>
            </div>
            <div 
              ref={addToRefs}
              className="w-full md:w-1/2 opacity-0 translate-y-10 transition-all duration-700 ease-out delay-200"
            >
              <img 
                src="https://s.coze.cn/image/SzZaIct2kj0/" 
                alt="风尚集办公环境" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section className="py-16 px-4 md:px-8 bg-accent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary mb-4">战略背景</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">紧跟时代步伐，引领行业变革</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'fa-lightbulb', title: '行业变革', desc: '时尚产业正经历数字化转型，消费者对个性化、定制化产品的需求日益增长。' },
              { icon: 'fa-robot', title: '技术驱动', desc: '人工智能、大数据和云计算等技术的发展，为时尚设计带来了革命性的变化。' },
              { icon: 'fa-globe', title: '全球连接', desc: '全球化背景下，设计师、品牌和消费者之间的连接需求日益增长，我们致力于构建无国界平台。' }
            ].map((item, idx) => (
              <div 
                key={idx}
                ref={addToRefs}
                className="bg-white p-8 rounded-lg shadow-sm border border-border hover:-translate-y-2 hover:shadow-lg transition-all duration-300 opacity-0 translate-y-10"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-6 text-white shadow-lg shadow-primary/20">
                  <i className={`fas ${item.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary mb-12 text-center">发展历程</h2>
          <div className="relative pl-8 md:pl-0">
             {/* Vertical Line */}
             <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2"></div>
             
             {[
                { year: '2020', title: '公司成立', desc: '风尚集在上海成立，创始团队来自顶尖科技公司和时尚行业。' },
                { year: '2021', title: '平台上线', desc: '风尚集AIGC时尚设计平台正式上线，首批入驻设计师超过1000名。' },
                { year: '2023', title: '行业领先', desc: '平台设计师数量突破10,000名，合作品牌超过500家，交易额突破1亿元。' },
                { year: '2024', title: '全球化布局', desc: '启动全球化战略，拓展海外市场，推出多语言版本。' }
             ].map((item, idx) => (
                <div key={idx} ref={addToRefs} className={`relative mb-12 last:mb-0 opacity-0 translate-y-10 transition-all duration-700 flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="hidden md:block w-1/2"></div>
                    <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-md transform -translate-x-1/2 z-10"></div>
                    <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                        <div className="bg-white p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-primary font-bold text-lg block mb-1">{item.year}</span>
                            <h3 className="text-xl font-bold text-text-primary mb-2">{item.title}</h3>
                            <p className="text-text-secondary">{item.desc}</p>
                        </div>
                    </div>
                </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;