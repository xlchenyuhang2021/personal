"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const cleanups: Array<() => void> = [];

    const handlePrintShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "p") {
        event.preventDefault();
        window.print();
      }
    };

    document.addEventListener("keydown", handlePrintShortcut);
    cleanups.push(() => document.removeEventListener("keydown", handlePrintShortcut));

    const sections = Array.from(
      document.querySelectorAll<HTMLDetailsElement>("details.section")
    );
    const headerEl = document.querySelector<HTMLElement>(".header");

    const saveOpenState = () => {
      const state: Record<string, boolean> = {};
      sections.forEach((section) => {
        if (section.id) {
          state[section.id] = section.open;
        }
      });
      try {
        localStorage.setItem("resume_sections_open", JSON.stringify(state));
      } catch (error) {
        // ignore storage errors
      }
    };

    const loadOpenState = () => {
      try {
        const raw = localStorage.getItem("resume_sections_open");
        if (!raw) {
          return;
        }
        const state = JSON.parse(raw) as Record<string, boolean>;
        sections.forEach((section) => {
          if (section.id && Object.prototype.hasOwnProperty.call(state, section.id)) {
            section.open = Boolean(state[section.id]);
          }
        });
      } catch (error) {
        // ignore parse errors
      }
    };

    const updateHeaderTimerState = () => {
      if (!headerEl) {
        return;
      }
      const anyOpen = sections.some((section) => section.open);
      headerEl.classList.toggle("timer-critical", !anyOpen);
    };

    const updateActivitiesSummary = () => {
      const detailsEl = document.getElementById("section-activities");
      if (!detailsEl) {
        return;
      }
      const summaryEl = detailsEl.querySelector("summary");
      if (!summaryEl) {
        return;
      }
      const titles = Array.from(
        detailsEl.querySelectorAll<HTMLElement>(".item .item-title")
      )
        .map((el) => (el.textContent || "").trim())
        .filter(Boolean);
      const count = titles.length;
      const shown = titles.slice(0, 5).join(" / ");
      const suffix = count > 5 ? ` 等${count}项` : "";
      const text = count > 0 ? `校园活动（${count}项：${shown}${suffix}）` : "校园活动";
      summaryEl.innerHTML = `${text} <span class="micro-timer gaia energy" aria-hidden="true"><i></i><i></i><i></i></span>`;
    };

    loadOpenState();
    updateHeaderTimerState();
    updateActivitiesSummary();

    sections.forEach((section) => {
      const handleToggle = () => {
        saveOpenState();
        const summaryEl = section.querySelector("summary");
        if (summaryEl) {
          summaryEl.classList.remove("flash-blue", "flash-red");
          void summaryEl.offsetWidth;
          summaryEl.classList.add(section.open ? "flash-blue" : "flash-red");
        }
        updateHeaderTimerState();
      };
      section.addEventListener("toggle", handleToggle);
      cleanups.push(() => section.removeEventListener("toggle", handleToggle));
    });

    const expandAllBtn = document.getElementById("expand-all");
    if (expandAllBtn) {
      const handleExpandAll = () => {
        sections.forEach((section) => {
          section.open = true;
        });
        saveOpenState();
        updateHeaderTimerState();
      };
      expandAllBtn.addEventListener("click", handleExpandAll);
      cleanups.push(() => expandAllBtn.removeEventListener("click", handleExpandAll));
    }

    const collapseAllBtn = document.getElementById("collapse-all");
    if (collapseAllBtn) {
      const handleCollapseAll = () => {
        sections.forEach((section) => {
          section.open = false;
        });
        saveOpenState();
        updateHeaderTimerState();
      };
      collapseAllBtn.addEventListener("click", handleCollapseAll);
      cleanups.push(() => collapseAllBtn.removeEventListener("click", handleCollapseAll));
    }

    const printBtn = document.getElementById("print-resume");
    if (printBtn) {
      const handlePrintClick = () => window.print();
      printBtn.addEventListener("click", handlePrintClick);
      cleanups.push(() => printBtn.removeEventListener("click", handlePrintClick));
    }

    const handleCopy = (element: HTMLElement) => {
      const text = element.getAttribute("data-copy") ?? element.textContent ?? "";
      if ("clipboard" in navigator && navigator.clipboard) {
        navigator.clipboard
          .writeText(text)
          .then(() => {
            element.classList.add("copied");
            window.setTimeout(() => element.classList.remove("copied"), 1200);
          })
          .catch(() => {
            // ignore clipboard errors
          });
      }
    };

    const copyTargets = Array.from(document.querySelectorAll<HTMLElement>(".copyable"));
    copyTargets.forEach((element) => {
      const handleClick = () => handleCopy(element);
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleCopy(element);
        }
      };
      element.addEventListener("click", handleClick);
      element.addEventListener("keydown", handleKeyDown);
      cleanups.push(() => {
        element.removeEventListener("click", handleClick);
        element.removeEventListener("keydown", handleKeyDown);
      });
    });

    const skillItems = Array.from(
      document.querySelectorAll<HTMLLIElement>(".skill-category li")
    );
    skillItems.forEach((item) => {
      const handleSkillClick = () => item.classList.toggle("active");
      item.addEventListener("click", handleSkillClick);
      cleanups.push(() => item.removeEventListener("click", handleSkillClick));
    });

    const backTopButton = document.getElementById("back-to-top");
    if (backTopButton) {
      const handleBackTopClick = () =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      backTopButton.addEventListener("click", handleBackTopClick);
      cleanups.push(() => backTopButton.removeEventListener("click", handleBackTopClick));

      const handleScroll = () => {
        if (window.scrollY > 400) {
          backTopButton.classList.add("show");
        } else {
          backTopButton.classList.remove("show");
        }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", handleScroll));
      handleScroll();
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <>
      <div className="container">
        <div className="header">
          <h1>陈昱行</h1>
          <div className="title">机电工程 · 数据与自动化 · 市场与运营</div>
          <div className="contact-info">
            <span
              className="copyable"
              role="button"
              tabIndex={0}
              aria-label="复制邮箱"
              data-copy="xlchenyuhang2021@126.com"
            >
              📧 xlchenyuhang2021@126.com
            </span>
            <span
              className="copyable"
              role="button"
              tabIndex={0}
              aria-label="复制手机号"
              data-copy="+86 18662055966"
            >
              📱 +86 18662055966
            </span>
            <span
              className="copyable"
              role="button"
              tabIndex={0}
              aria-label="复制位置"
              data-copy="江苏·盐城 / 澳大利亚·墨尔本"
            >
              📍 江苏·盐城 / 澳大利亚·墨尔本
            </span>
          </div>
          <div className="color-timer" title="Color Timer" />
        </div>

        <div className="content">
          <div className="controls">
            <button id="expand-all" type="button">
              展开全部
            </button>
            <button id="collapse-all" type="button">
              收起全部
            </button>
            <button id="print-resume" type="button">
              导出PDF
            </button>
          </div>

          <details className="section" id="section-about" open>
            <summary className="section-title">
              个人简介{" "}
              <span className="micro-timer tiga energy" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="item-description">
              <p>
                机电工程系统学士（墨尔本大学），实习期间主导AI驱动的市场与销售运营、三轴机器人码垛自动化与PLC/视觉识别系统，具备数据分析、流程优化与跨职能协作能力，关注效率提升与可量化成果。
              </p>
            </div>
          </details>

          <details className="section" id="section-experience" open>
            <summary className="section-title">
              工作经历{" "}
              <span className="micro-timer dyna energy" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="section-body">
              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">江苏超群机械制造有限公司</div>
                    <div className="item-subtitle">
                      实习生 – AI驱动的市场营销与销售运营（兼职）
                    </div>
                  </div>
                  <div className="item-date">2024.01 - 2025.10 · 江苏盐城</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>
                      构建客户画像数据库（MySQL + Python），清洗与细分216条咨询：东南亚客户42%（68%重交期）、中东28%（73%需本地支持）、欧美30%（决策周期45天+）；回复率41%→62%。
                    </li>
                    <li>
                      集成通义千问API部署智能邮件响应Agent，实现自动报价、关键词提取与95%+翻译准确率；邮件处理8分钟→3.5分钟（+56%）。
                    </li>
                    <li>
                      设计客户旅程5阶段追踪系统（Notion），追踪37个潜客并转化12单（32.4%，高于部均21%）。
                    </li>
                    <li>
                      搭建合同/出口文档自动化（Notion + Google Sheets脚本），准备时间45→28分钟（+37.8%），错误率↓65%。
                    </li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">江苏金鼎机械制造有限公司</div>
                    <div className="item-subtitle">实习生 – 跨职能运营与品牌体验设计</div>
                  </div>
                  <div className="item-date">2024.12 - 2025.02 · 江苏盐城</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>完成装配、技术、财务轮岗，将品牌与用户体验理念融入生产运营，主导设备表面标签系统设计。</li>
                    <li>⼯程与质量：依据ISO标准完成12批次出厂检测（转速误差、绝缘电阻、振动水平）。</li>
                    <li>品牌体验：设计含品牌标识、安全图标、服务二维码与环保认证的多语言贴纸系统（中/英/俄）。</li>
                    <li>结果：品牌印象评分+35%，售后咨询-40%；方案被技术团队采纳并应用于3批产品。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">西门子</div>
                    <div className="item-subtitle">实习生 – 三轴机器人码垛项目</div>
                  </div>
                  <div className="item-date">2025.04 · 广州</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>配置S7-1511 PLC与16个I/O的实时监控系统，基于72小时数据识别3类主要异常模式。</li>
                    <li>设计有限状态机（FSM）4态逻辑（待机→手动→自动→故障），模式切换3.2s→1.8s（+43.7%）。</li>
                    <li>部署视觉识别（模板匹配+边缘检测），不同光照准确率98.7%，定位精度±0.5mm。</li>
                    <li>闭环反馈与安全互锁，操作错误率1.5%→0.2%，系统可靠性99.8%。</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>

          <details className="section" id="section-projects" open>
            <summary className="section-title">
              项目经验{" "}
              <span className="micro-timer gaia energy" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="section-body">
              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">AI驱动的市场与销售运营平台</div>
                    <div className="item-subtitle">数据管道 / 自动化 / 智能Agent</div>
                  </div>
                  <div className="item-date">2024.01 - 2025.10</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>客户画像构建：MySQL+Python（Pandas）完成数据清洗与细分，提升回复率41%→62%。</li>
                    <li>沟通效率：通义千问API智能邮件处理，8分钟→3.5分钟（+56%）。</li>
                    <li>转化追踪：客户旅程地图与状态表，37潜客→12订单（32.4%）。</li>
                    <li>合同与出口文档自动化：45→28分钟（+37.8%），错误↓65%。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">三轴机器人码垛系统</div>
                    <div className="item-subtitle">PLC（S7-1511）/ FSM / 视觉识别</div>
                  </div>
                  <div className="item-date">2025.04</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>FSM建模与PLC编程，模式响应3.2s→1.8s（+43.7%）。</li>
                    <li>模板匹配+边缘检测，识别准确率98.7%，定位±0.5mm。</li>
                    <li>闭环反馈+安全互锁，错误率1.5%→0.2%，可靠性99.8%。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">设备表面标签与品牌体验系统</div>
                    <div className="item-subtitle">多语言标签 / 触点设计 / 服务入口</div>
                  </div>
                  <div className="item-date">2024.12 - 2025.02</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>设计品牌、安全、服务二维码与环保认证标签系统（中/英/俄）。</li>
                    <li>品牌印象+35%，售后咨询-40%，方案应用于3批产品。</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>

          <details className="section" id="section-education" open>
            <summary className="section-title">
              教育背景{" "}
              <span className="micro-timer zero energy" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="section-body">
              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">墨尔本大学（QS排名：13）</div>
                    <div className="item-subtitle">机电工程系统学士 · 优秀毕业生</div>
                  </div>
                  <div className="item-date">2022.02 - 2025.07</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>学术表现优异，擅长工程基础与跨学科问题解决。</li>
                    <li>核心课程：工程技术与社会、C语言数值计算导论、线性代数、工程风险管理、机械系统设计、系统建模与分析。</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>

          <details className="section" id="section-skills" open>
            <summary className="section-title">
              专业技能{" "}
              <span className="micro-timer zeta energy" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="section-body">
              <div className="skills-container">
                <div className="skill-category">
                  <h4>技术技能</h4>
                  <ul>
                    <li>MySQL、Python（Pandas）</li>
                    <li>PLC编程（S7-1511）、有限状态机（FSM）建模</li>
                    <li>图像处理（模板匹配、边缘检测）</li>
                    <li>AI API集成（通义千问）</li>
                  </ul>
                </div>

                <div className="skill-category">
                  <h4>数据分析</h4>
                  <ul>
                    <li>客户细分、数据清洗与标准化</li>
                    <li>性能监控与统计分析</li>
                    <li>指标设计与效果评估</li>
                  </ul>
                </div>

                <div className="skill-category">
                  <h4>工具与平台</h4>
                  <ul>
                    <li>Notion、Google Sheets、Microsoft Office</li>
                    <li>自动化脚本与数据库管理系统</li>
                  </ul>
                </div>

                <div className="skill-category">
                  <h4>语言能力</h4>
                  <ul>
                    <li>英语（流利）</li>
                    <li>中文（母语）</li>
                  </ul>
                </div>

                <div className="skill-category">
                  <h4>核心能力</h4>
                  <ul>
                    <li>跨职能协作、项目管理</li>
                    <li>客户关系管理、流程优化</li>
                    <li>活动协调与品牌体验设计</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>

          <details className="section" id="section-activities">
            <summary className="section-title">
              校园活动（5项：农村教育行动计划 / 中国服饰协会 / Union Mart / 中华文化协会 / 华人学生心理协会）{" "}
              <span className="micro-timer gaia energy" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <div className="section-body">
              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">中国农村教育行动计划 · 成员</div>
                    <div className="item-subtitle">澳大利亚 · 墨尔本</div>
                  </div>
                  <div className="item-date">2024.02 - 2024.08</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>收集与分析学生反馈以改进项目交付与参与策略。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">中国服饰协会 · 成员</div>
                    <div className="item-subtitle">澳大利亚 · 墨尔本</div>
                  </div>
                  <div className="item-date">2024.02 - 2024.08</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>参与唐人街游行活动，协调志愿者与教师确保顺利执行。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">Union Mart · 志愿者</div>
                    <div className="item-subtitle">澳大利亚 · 墨尔本</div>
                  </div>
                  <div className="item-date">2023.01 - 2023.12</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>管理库存与组织日用品分发，提供产品咨询与使用说明，维护安全与效率。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">中华文化协会 · 成员</div>
                    <div className="item-subtitle">澳大利亚 · 墨尔本</div>
                  </div>
                  <div className="item-date">2022.12 - 2023.12</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>参加中华文化竞赛，展示文化推广与演示技能。</li>
                  </ul>
                </div>
              </div>

              <div className="item">
                <div className="item-header">
                  <div>
                    <div className="item-title">澳大利亚华人学生心理协会 · 成员</div>
                    <div className="item-subtitle">澳大利亚 · 墨尔本</div>
                  </div>
                  <div className="item-date">2022.06 - 2023.06</div>
                </div>
                <div className="item-description">
                  <ul>
                    <li>组织迎新活动与管理访客登记，提升活动运营与参与体验。</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>

          <details className="section" id="section-review" open>
            <summary className="section-title">个人评价</summary>
            <div className="item-description">
              <ul>
                <li>具备良好的代码规范和编程习惯，注重代码质量和可维护性</li>
                <li>学习能力强，能够快速掌握新技术和工具</li>
                <li>具备良好的团队协作精神和沟通能力</li>
                <li>工作认真负责，能够承受一定的工作压力</li>
                <li>热爱技术分享，积极参与开源社区</li>
              </ul>
            </div>
          </details>
        </div>
    </div>

      <button className="back-to-top" id="back-to-top" aria-label="返回顶部">
        ↑
      </button>
    </>
  );
}
