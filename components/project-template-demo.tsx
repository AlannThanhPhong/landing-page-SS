"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Bell, Check, ChevronRight, CircleDollarSign, Heart, House, Leaf, Mail, Menu, PieChart, Sparkles, UsersRound } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { TemplateItem } from "@/lib/templates";
import "./project-template-demo.css";
import "./project-template-kismet.css";
import "./project-mobile-preview.css";

const genericMetrics = [
  ["12", "hạng mục đang theo dõi"],
  ["86%", "mục tiêu trong tiến độ"],
  ["24/7", "dữ liệu luôn sẵn sàng"],
];

function MobileAppPreview({ template, active, setActive }: { template: TemplateItem; active: string; setActive: (tab: string) => void }) {
  const tabs = ["Tổng quan", "Vận hành", "Báo cáo"];
  const summary = active === "Vận hành" ? ["08", "đầu việc hôm nay"] : active === "Báo cáo" ? ["94%", "mục tiêu hoàn thành"] : ["12", "mục đang theo dõi"];
  return <section className="project-mobile-preview" id="workspace">
    <div className="project-mobile-intro"><span>01 / MOBILE APP</span><h2>Gọn trong tay, rõ trong từng thao tác.</h2><p>Đây là bản mô phỏng giao diện điện thoại. Nội dung và tính năng thực tế sẽ tiếp tục được hoàn thiện theo quy trình sử dụng.</p><div className="project-app-development"><Sparkles size={14} /> App đang trong quá trình phát triển</div><ul>{template.features.map(feature => <li key={feature}><Check size={15} /> {feature}</li>)}</ul></div>
    <div className="project-phone-stage"><div className="project-phone"><div className="project-phone-notch" /><div className="project-phone-screen"><header><div><small>CHÀO BUỔI SÁNG</small><b>{template.name}</b></div><button type="button" aria-label="Thông báo"><Bell size={16} /></button></header><div className="project-phone-development"><Sparkles size={12} /> Đang phát triển</div><div className="project-phone-tabs">{tabs.map(tab => <button type="button" key={tab} className={active === tab ? "active" : ""} onClick={() => setActive(tab)}>{tab}</button>)}</div><article className="project-phone-summary"><span>{active === "Tổng quan" ? <House size={18} /> : active === "Vận hành" ? <UsersRound size={18} /> : <PieChart size={18} />}</span><small>{summary[1].toUpperCase()}</small><b>{summary[0]}</b><i>+12% tuần này</i></article><div className="project-phone-stats"><article><span>TIẾN ĐỘ</span><b>86%</b><i><em /></i></article><article><span>GHI NHẬN</span><b>24</b><i><em /></i></article></div><section className="project-phone-activity"><div><span>HOẠT ĐỘNG GẦN ĐÂY</span><a href="#workspace">Xem tất cả <ChevronRight size={14} /></a></div>{["Cập nhật trạng thái mới", "Một yêu cầu đang chờ", "Lịch nhắc đã sẵn sàng"].map((item, index) => <button type="button" key={item}><i>{index === 0 ? <CircleDollarSign size={15} /> : index === 1 ? <UsersRound size={15} /> : <Check size={15} />}</i><span>{item}<small>Vừa xong</small></span><ChevronRight size={14} /></button>)}</section><footer><button type="button" className="active"><House size={16} /><span>Trang chủ</span></button><button type="button"><UsersRound size={16} /><span>Danh mục</span></button><button type="button"><PieChart size={16} /><span>Thống kê</span></button></footer></div></div></div>
  </section>;
}

export function ProjectTemplateDemo({ template }: { template: TemplateItem }) {
  const app = template.sourceKind === "app";
  const [active, setActive] = useState("Tổng quan");

  if (template.slug === "evermore-invitation") return <KismetLoveDemo />;

  if (app) {
    return <main className="project-template-demo is-app" id="top"><MobileAppPreview template={template} active={active} setActive={setActive} /></main>;
  }

  const tabs = app ? ["Tổng quan", "Vận hành", "Báo cáo"] : ["Giới thiệu", "Giải pháp", "Liên hệ"];

  return <main className={`project-template-demo ${app ? "is-app" : "is-site"}`} id="top">
    <header className="project-template-nav">
      <a href="#top" className="project-template-brand">{template.name}<i>.</i></a>
      <nav aria-label="Điều hướng giao diện mẫu">{tabs.map(tab => <a href={app ? "#workspace" : "#solutions"} key={tab}>{tab}</a>)}</nav>
      <a href="#contact" className="project-template-nav-cta">{app ? "Bắt đầu dùng" : "Nhận tư vấn"} <ArrowUpRight size={15} /></a>
      <button className="project-template-menu" type="button" aria-label="Mở menu"><Menu size={20} /></button>
    </header>

    <section className="project-template-hero">
      <div className="project-template-copy"><span><Sparkles size={13} /> {app ? "GIAO DIỆN APP · ĐANG TRONG QUÁ TRÌNH PHÁT TRIỂN" : "GIAO DIỆN MẪU · NỘI DUNG MINH HỌA"}</span><h1>{template.tagline}</h1><p>{template.description}</p><div><a href={app ? "#workspace" : "#solutions"} className="project-template-primary">{app ? "Khám phá giao diện app" : "Khám phá giải pháp"} <ArrowRight size={17} /></a><a href="#contact" className="project-template-secondary">{app ? "Xem tính năng" : "Xem cấu trúc trang"}</a></div></div>
      <div className="project-template-cover"><span>{app ? "MOBILE EXPERIENCE / 2026" : "DESIGN SYSTEM / 2026"}</span><i>{template.name.slice(0, 2).toUpperCase()}</i></div>
    </section>

    {app ? <MobileAppPreview template={template} active={active} setActive={setActive} /> : <>
      <section className="project-proof"><span>ĐƯỢC XÂY DỰNG ĐỂ KỂ MỘT CÂU CHUYỆN RÕ RÀNG</span><div>{genericMetrics.map(([value, label]) => <article key={label}><b>{value}</b><small>{label}</small></article>)}</div></section>
      <section className="project-solutions" id="solutions"><div className="project-section-heading"><span>01 / CẤU TRÚC MẪU</span><h2>Từ điểm chạm đầu tiên đến hành động rõ ràng.</h2><p>Bố cục được thiết kế để hình ảnh dẫn dắt cảm xúc, trong khi nội dung giúp khách hàng ra quyết định nhanh hơn.</p></div><div className="project-solution-grid">{template.features.slice(0, 4).map((feature, index) => <article key={feature}><span>0{index + 1}</span><h3>{feature}</h3><p>Khối nội dung minh họa có thể tùy chỉnh theo thương hiệu, khách hàng và mục tiêu kinh doanh của bạn.</p><ArrowUpRight size={18} /></article>)}</div></section>
      <section className="project-showcase"><div className="project-showcase-image"><span>HÌNH ẢNH LÀ ĐIỂM BẮT ĐẦU</span></div><div><span>02 / TRẢI NGHIỆM</span><h2>Một giao diện có nhịp điệu riêng.</h2><p>Từng phần nội dung được đặt đúng thời điểm để người xem luôn biết cần nhìn gì và làm gì tiếp theo.</p><a href="#contact">Trao đổi về mẫu này <ArrowRight size={17} /></a></div></section>
    </>}

    <section className="project-template-contact" id="contact"><span>03 / CÙNG BẮT ĐẦU</span><h2>{app ? "Một không gian gọn hơn cho đội ngũ của bạn." : "Biến giao diện này thành câu chuyện của bạn."}</h2><Link href="/#contact">Trao đổi cùng DevDes <ArrowUpRight size={19} /></Link></section>
    <footer><a href="#top">{template.name}<i>.</i></a><span>Giao diện mẫu lấy cảm hứng từ dự án thực tế</span><small>© 2026 DevDes.click</small></footer>
  </main>;
}

function KismetLoveDemo() {
  const projects = [
    { names: "Mai Anh & Quang Sơn", theme: "Heritage & Harmony", image: "/images/projects/kismet/mai-anh-quang-son.jpg", url: "https://www.kismet-love.com/thiep/20260612-QSMA", tags: ["French style", "Garden", "Hand drawn"] },
    { names: "Ngọc Dung & Ngọc Lan", theme: "Love at First Sight", image: "/images/projects/kismet/ngoc-dung-ngoc-lan.webp", url: "https://www.kismet-love.com/thiep/20260323-NDNL", tags: ["Garden", "Romantic", "Modern"] },
    { names: "Kim Hiền & Văn Tài", theme: "Ngày mình chung đôi", image: "/images/projects/kismet/kim-hien-van-tai.webp", url: "https://www.kismet-love.com/thiep/20261027-KHVT", tags: ["Minimalist", "Elegant", "Garden"] },
  ];

  return <main className="kismet-love-demo" id="top">
    <header className="kl-nav">
      <a className="kl-wordmark" href="#top">k<span>is</span>met <i>love</i></a>
      <nav aria-label="Điều hướng"><a href="#projects">Câu chuyện</a><a href="#templates">Kho mẫu thiệp</a><a href="#process">Quy trình</a></nav>
      <a className="kl-nav-cta" href="#templates">Tìm thiệp của bạn <ArrowUpRight size={15} /></a>
      <a className="kl-menu" href="#templates" aria-label="Khám phá bộ sưu tập"><Menu size={20} /></a>
    </header>

    <section className="kl-hero">
      <div className="kl-hero-copy">
        <p className="kl-kicker"><span /> Little details, lasting memories</p>
        <h1>Wedding templates<br />you can <em>edit.</em></h1>
        <p className="kl-intro">Một lời mời mang dấu ấn của hai bạn. Chọn mẫu yêu thích, viết câu chuyện riêng và gửi lời thương thật nhẹ nhàng.</p>
        <div className="kl-hero-actions"><a className="kl-button" href="#templates">Khám phá mẫu thiệp <ArrowRight size={16} /></a><a className="kl-text-link" href="#process">Cách thực hiện <ArrowDown size={15} /></a></div>
        <div className="kl-assurances"><span><Check size={14} /> Chỉnh sửa ngay trên trình duyệt</span><span><Check size={14} /> Thiết kế bằng sự dịu dàng</span></div>
      </div>
      <div className="kl-hero-art">
        <span className="kl-art-note">a little piece of your forever</span>
        <div className="kl-envelope"><span /></div>
        <a href={projects[0].url} className="kl-feature-card" target="_blank" rel="noreferrer"><Image src={projects[0].image} alt="Mai Anh và Quang Sơn trong bộ thiệp Heritage & Harmony" width={760} height={900} /><span><small>Heritage &amp; Harmony</small><b>Mai Anh &amp; Quang Sơn</b></span></a>
        <span className="kl-seal">k<small>with love</small></span>
      </div>
    </section>

    <div className="kl-trust"><span><Heart /> Riêng như chuyện tình của bạn</span><span><Mail /> Gửi lời mời trong một chạm</span><span><Leaf /> Nhẹ nhàng với môi trường</span></div>

    <section className="kl-projects" id="projects">
      <div className="kl-heading"><div><p className="kl-kicker">Real wedding projects</p><h2>Những câu chuyện<br /><em>đã gửi trao.</em></h2></div><p>Mỗi tấm thiệp là một kỷ vật riêng của hai người. Chạm vào từng khung hình để mở trọn vẹn câu chuyện.</p></div>
      <div className="kl-project-grid">{projects.map((project, index) => <article className="kl-project-card" key={project.names}>
        <div className="kl-project-index"><span>STORY N° 0{index + 1}</span><b>REAL WEDDING</b></div>
        <a className="kl-project-image" href={project.url} target="_blank" rel="noreferrer"><Image src={project.image} alt={`Thiệp cưới ${project.names} — ${project.theme}`} width={720} height={900} /><span><small>{project.theme}</small><b>{project.names}</b></span></a>
        <div className="kl-project-info"><h3>{project.names}</h3><p>{project.theme}</p><div>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href={project.url} target="_blank" rel="noreferrer">Xem thiệp trực tiếp <ArrowUpRight size={15} /></a></div>
      </article>)}</div>
    </section>

    <section className="kl-templates" id="templates"><p className="kl-kicker">Find your feeling</p><h2>Một chiếc thiệp,<br /><em>thật là hai bạn.</em></h2><p className="kl-section-intro">Chọn cảm hứng phù hợp, rồi tự tay thêm những điều chỉ hai bạn mới có.</p><div className="kl-template-types"><article><span>01 / ROMANTIC</span><h3>Dịu dàng &amp; lãng mạn</h3><p>Hoa lá, sắc màu mềm và những lời nhắn đong đầy tình cảm.</p></article><article><span>02 / EDITORIAL</span><h3>Tinh tế &amp; hiện đại</h3><p>Bố cục thanh lịch, hình ảnh dẫn lối cho câu chuyện của hai bạn.</p></article><article><span>03 / PERSONAL</span><h3>Riêng mình hai ta</h3><p>Tùy chỉnh từng chi tiết để lưu giữ dấu ấn của ngày đặc biệt.</p></article></div><a className="kl-button" href="https://www.kismet-love.com/" target="_blank" rel="noreferrer">Khám phá kho mẫu <ArrowRight size={16} /></a></section>

    <section className="kl-process" id="process"><div><p className="kl-kicker">Your story, your way</p><h2>Từ ý tưởng<br />đến lời mời <em>thân thương.</em></h2><p>Chọn một thiết kế, thêm câu chuyện của riêng bạn và chia sẻ với những người mình yêu quý.</p><a className="kl-text-link" href="https://www.kismet-love.com/" target="_blank" rel="noreferrer">Bắt đầu tạo thiệp <ArrowUpRight size={15} /></a></div><ol><li><span>01</span><div><b>Chọn mẫu yêu thích</b><p>Tìm phong cách kể đúng câu chuyện của hai bạn.</p></div></li><li><span>02</span><div><b>Thêm dấu ấn riêng</b><p>Viết lời mời, chọn hình ảnh và chỉnh sửa theo ý mình.</p></div></li><li><span>03</span><div><b>Gửi lời thương</b><p>Chia sẻ thiệp trực tuyến với gia đình và bạn bè.</p></div></li></ol></section>

    <footer className="kl-footer"><a className="kl-wordmark" href="#top">k<span>is</span>met <i>love</i></a><span>Little details, lasting memories.</span><a href="https://www.kismet-love.com/" target="_blank" rel="noreferrer">Truy cập Kismet Love <ArrowUpRight size={14} /></a></footer>
  </main>;
}
