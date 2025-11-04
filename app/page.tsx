"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="home-wrapper">
      {/* Navigation */}
      <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="nav-content">
          <div className="nav-logo">陈昱行</div>
          <div className="nav-links">
            <a href="#about" className="nav-link">
              关于
            </a>
            <a href="#experience" className="nav-link">
              经历
            </a>
            <a href="#skills" className="nav-link">
              技能
            </a>
            <Link href="/game" className="nav-link">
              🎮 游戏
            </Link>
            <Link href="/resume" className="nav-link nav-link-primary">
              查看简历
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-greeting">你好，我是</span>
            <span className="hero-name">陈昱行</span>
          </h1>
          <p className="hero-subtitle">
            机电工程师 · 数据分析 · 自动化专家
          </p>
          <p className="hero-description">
            热衷于用技术驱动业务增长，将工程思维与市场洞察相结合，
            <br />
            创造可量化的价值与影响力。
          </p>
          <div className="hero-actions">
            <Link href="/resume" className="btn btn-primary">
              查看完整简历
            </Link>
            <a href="#contact" className="btn btn-secondary">
              联系我
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">🤖</div>
            <div className="card-text">AI驱动</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">📊</div>
            <div className="card-text">数据分析</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">⚙️</div>
            <div className="card-text">自动化</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section section-about">
        <div className="section-content">
          <h2 className="section-heading">关于我</h2>
          <div className="about-grid">
            <div className="about-text">
              <p className="about-paragraph">
                毕业于<strong>墨尔本大学</strong>机电工程系统专业（QS排名：13），
                在实习期间主导了多个AI驱动的市场运营项目和工业自动化系统。
              </p>
              <p className="about-paragraph">
                我擅长将<strong>数据分析</strong>、<strong>流程优化</strong>
                与<strong>跨职能协作</strong>相结合，专注于创造可量化的业务成果。
                从客户画像构建到PLC编程，从智能Agent部署到品牌体验设计，
                我始终追求效率提升与创新突破。
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">+56%</div>
                <div className="stat-label">邮件处理效率提升</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">32.4%</div>
                <div className="stat-label">客户转化率</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">98.7%</div>
                <div className="stat-label">视觉识别准确率</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section id="experience" className="section section-experience">
        <div className="section-content">
          <h2 className="section-heading">核心经历</h2>
          <div className="experience-grid">
            <div className="exp-card">
              <div className="exp-icon">🏢</div>
              <h3 className="exp-title">江苏超群机械</h3>
              <p className="exp-role">AI驱动的市场营销与销售运营</p>
              <p className="exp-description">
                构建客户画像数据库，部署智能邮件响应Agent，
                实现邮件处理效率提升56%，客户转化率达32.4%。
              </p>
            </div>
            <div className="exp-card">
              <div className="exp-icon">⚡</div>
              <h3 className="exp-title">西门子</h3>
              <p className="exp-role">三轴机器人码垛项目</p>
              <p className="exp-description">
                配置S7-1511 PLC系统，部署视觉识别方案，
                模式响应时间提升43.7%，系统可靠性达99.8%。
              </p>
            </div>
            <div className="exp-card">
              <div className="exp-icon">🎯</div>
              <h3 className="exp-title">江苏金鼎机械</h3>
              <p className="exp-role">跨职能运营与品牌体验设计</p>
              <p className="exp-description">
                设计多语言标签系统，品牌印象评分提升35%，
                售后咨询减少40%。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-skills">
        <div className="section-content">
          <h2 className="section-heading">专业技能</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3 className="skill-title">技术能力</h3>
              <div className="skill-tags">
                <span className="skill-tag">Python</span>
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">PLC编程</span>
                <span className="skill-tag">视觉识别</span>
                <span className="skill-tag">AI API集成</span>
              </div>
            </div>
            <div className="skill-card">
              <h3 className="skill-title">数据分析</h3>
              <div className="skill-tags">
                <span className="skill-tag">客户细分</span>
                <span className="skill-tag">数据清洗</span>
                <span className="skill-tag">性能监控</span>
                <span className="skill-tag">效果评估</span>
              </div>
            </div>
            <div className="skill-card">
              <h3 className="skill-title">核心优势</h3>
              <div className="skill-tags">
                <span className="skill-tag">跨职能协作</span>
                <span className="skill-tag">项目管理</span>
                <span className="skill-tag">流程优化</span>
                <span className="skill-tag">品牌体验</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-contact">
        <div className="section-content">
          <h2 className="section-heading">联系方式</h2>
          <div className="contact-grid">
            <a href="mailto:xlchenyuhang2021@126.com" className="contact-card">
              <div className="contact-icon">📧</div>
              <div className="contact-info">
                <div className="contact-label">邮箱</div>
                <div className="contact-value">xlchenyuhang2021@126.com</div>
              </div>
            </a>
            <a href="tel:+8618662055966" className="contact-card">
              <div className="contact-icon">📱</div>
              <div className="contact-info">
                <div className="contact-label">电话</div>
                <div className="contact-value">+86 18662055966</div>
              </div>
            </a>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div className="contact-info">
                <div className="contact-label">位置</div>
                <div className="contact-value">江苏·盐城 / 澳大利亚·墨尔本</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            © 2025 陈昱行. 用心创造价值，用技术驱动未来。
          </p>
          <Link href="/resume" className="footer-link">
            查看完整简历 →
          </Link>
        </div>
      </footer>
    </div>
  );
}
