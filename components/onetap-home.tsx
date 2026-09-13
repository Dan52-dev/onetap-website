"use client";

import {
	ArrowDownRight,
	ArrowUpRight,
	Building2,
	Check,
	ChevronDown,
	CircleDot,
	Coffee,
	Dumbbell,
	Hotel,
	Camera,
	MapPin,
	Menu,
	Minus,
	MoveRight,
	Scissors,
	ShoppingBag,
	Sparkles,
	Store,
	Utensils,
	X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

type ProductSnapshot = {
	name: string;
	description: string | null;
	slug: string;
	mediaGallery?: Array<{ url?: string | null }>;
} | null;

const WHATSAPP = "https://wa.me/77713357071";
const INSTAGRAM = "https://www.instagram.com/onetap.kaz/";
const HERO_IMAGE = "https://assets.crevio.co/fe5o15em92w2wohy9rhilclqprn2";

const navItems = [
	["PRODUCT", "product"],
	["HOW IT WORKS", "how-it-works"],
	["CASES", "cases"],
	["BUSINESS", "business"],
	["PRICE", "price"],
	["FAQ", "faq"],
] as const;

const industries = [
	["Рестораны", Utensils],
	["Кафе", Coffee],
	["Салоны", Scissors],
	["Барбершопы", Sparkles],
	["Магазины", ShoppingBag],
	["Фитнес-клубы", Dumbbell],
	["Отели", Hotel],
	["Сети", Building2],
] as const;

const faqs = [
	[
		"Как работает OneTap?",
		"На карточку записана ссылка на профиль вашей компании в 2ГИС. Клиент подносит смартфон к карточке — профиль открывается, отзыв можно оставить сразу.",
	],
	[
		"Нужен ли клиенту специальный телефон?",
		"Нет. NFC есть практически во всех современных смартфонах — iPhone и Android. Ничего устанавливать не нужно.",
	],
	[
		"Можно ли установить OneTap в нескольких филиалах?",
		"Да. Для каждой точки можно выпустить свои карточки; условия для сетей и оптовых заказов — по запросу.",
	],
	[
		"Как происходит настройка?",
		"Вы присылаете ссылку на профиль вашей компании в 2ГИС, мы записываем её на карточку и передаём готовую к использованию.",
	],
	[
		"Можно ли использовать OneTap в ресторане / салоне / магазине?",
		"Да. OneTap подходит любому бизнесу с физической точкой: карточка ставится на стойку, бар или ресепшен.",
	],
	[
		"Сколько времени занимает подключение?",
		"Минимум времени: от вас нужна только ссылка на профиль 2ГИС, остальное мы берём на себя.",
	],
] as const;

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	return <div className={`reveal ${className}`}>{children}</div>;
}

function SectionIntro({ index, eyebrow, title, copy }: { index: string; eyebrow: string; title: string; copy?: string }) {
	return (
		<div className="mb-14 grid gap-6 lg:grid-cols-[0.34fr_0.66fr] lg:items-end">
			<div className="tech-label flex items-center gap-3 text-[#17B26A]"><span className="section-index">{index}</span><span>{eyebrow}</span></div>
			<div>
				<h2 className="display-heading max-w-3xl text-4xl leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl">{title}</h2>
				{copy && <p className="mt-6 max-w-xl text-base leading-7 text-[#8A929A]">{copy}</p>}
			</div>
		</div>
	);
}

function Placeholder({ label, kind, className = "" }: { label: string; kind: string; className?: string }) {
	return (
		<div className={`media-placeholder group relative flex min-h-52 flex-col justify-between overflow-hidden p-5 ${className}`}>
			<div className="flex items-center justify-between"><span className="tech-label text-[#8A929A]">{kind}</span><ArrowUpRight className="size-4 text-[#17B26A] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
			<div><div className="mb-3 size-2 rounded-full bg-[#17B26A] shadow-[0_0_18px_rgba(23,178,106,.55)]" /><p className="text-lg text-white/80">{label}</p><p className="mt-1 text-xs text-[#6f797f]">Место для ваших материалов</p></div>
		</div>
	);
}

export function OneTapHome({ product }: { product: ProductSnapshot }) {
	const [menuOpen, setMenuOpen] = useState(false);
	const [openFaq, setOpenFaq] = useState(0);

	useEffect(() => {
		const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.12 });
		const nodes = document.querySelectorAll(".reveal");
		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);

	return (
		<div data-product-name={product?.name ?? "NFC-карточка OneTap"} className="onetap-site min-h-screen overflow-hidden bg-[#07090A] text-white">
			<header className="site-nav fixed inset-x-0 top-0 z-50">
				<div className="container flex h-[76px] items-center justify-between">
					<a href="#top" className="wordmark text-xl tracking-[-0.05em] text-white">OneTap<span className="text-[#17B26A]">.</span></a>
					<nav className="hidden items-center gap-7 lg:flex">
						{navItems.map(([label, href]) => <a key={href} href={`#${href}`} className="tech-label text-[#8A929A] transition-colors hover:text-white">{label}</a>)}
					</nav>
					<div className="hidden items-center gap-5 lg:flex"><span className="status-dot" /> <span className="tech-label text-[#8A929A]">BUILT FOR BUSINESS</span><a href={WHATSAPP} target="_blank" rel="noreferrer" className="nav-cta">Подключить <ArrowUpRight className="size-3.5" /></a></div>
					<button type="button" aria-label="Открыть меню" className="lg:hidden" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X /> : <Menu />}</button>
				</div>
				{menuOpen && <div className="border-t border-white/10 bg-[#090C0D]/95 px-5 py-5 backdrop-blur-xl lg:hidden"><div className="container flex flex-col gap-5">{navItems.map(([label, href]) => <a key={href} href={`#${href}`} onClick={() => setMenuOpen(false)} className="tech-label text-[#b9c0c5]">{label}</a>)}<a href={WHATSAPP} target="_blank" rel="noreferrer" className="button-primary w-full justify-center">Подключить OneTap <ArrowUpRight className="size-4" /></a></div></div>}
			</header>

			<main id="top">
				<section className="hero-section relative flex min-h-[860px] items-center pt-32 lg:min-h-[930px] lg:pt-24">
					<div className="hero-grid absolute inset-0" />
					<div className="container relative z-10 grid items-center gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6">
						<Reveal>
							<div className="mb-7 flex items-center gap-3 text-[#17B26A]"><span className="status-dot" /><span className="tech-label">ONE TAP / NFC TECHNOLOGY</span></div>
							<h1 className="display-heading max-w-3xl text-[clamp(3.6rem,7.4vw,7.8rem)] leading-[0.86] tracking-[-0.07em] text-white">Отзывы<br /><span className="text-[#8A929A]">начинаются</span><br />с одного<br /><span className="green-word">касания.</span></h1>
							<p className="mt-8 max-w-lg text-base leading-7 text-[#8A929A] sm:text-lg">OneTap упрощает путь клиента к отзыву в 2ГИС. Клиент прикладывает смартфон к NFC-карточке — и сразу переходит на страницу вашей компании.</p>
							<div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href={WHATSAPP} target="_blank" rel="noreferrer" className="button-primary">Подключить OneTap <ArrowUpRight className="size-4" /></a><a href="#how-it-works" className="button-secondary">Как это работает <MoveRight className="size-4" /></a></div>
							<div className="mt-14 flex items-center gap-4 text-[#6f797f]"><span className="tech-label">ONE TAP</span><span className="h-px w-12 bg-white/20" /><span className="tech-label">2ГИС</span><span className="h-px w-12 bg-[#17B26A]/70" /><span className="tech-label text-[#17B26A]">REVIEW</span></div>
						</Reveal>
						<Reveal className="relative lg:pl-10" >
							<div className="hero-visual-wrap">
								<div className="hero-image-frame"><Image src={HERO_IMAGE} alt="Матовая NFC-карточка OneTap рядом со смартфоном" width={1200} height={1000} priority className="h-full w-full object-cover" /></div>
								<div className="hero-stamp"><span className="tech-label text-[#17B26A]">2GIS REVIEW SYSTEM</span><span className="mt-2 block text-sm text-white/75">Одно касание.<br />Понятный следующий шаг.</span></div>
								<div className="hero-flow"><span>NFC</span><i /><span>2ГИС</span><i /><span className="text-[#17B26A]">REVIEW</span></div>
							</div>
						</Reveal>
					</div>
				</section>

				<section id="how-it-works" className="section-shell border-t border-white/10">
					<div className="container"><SectionIntro index="01" eyebrow="HOW IT WORKS" title="Один жест вместо нескольких действий." copy="Понятный сценарий, который считывается за несколько секунд — от визита до отзыва." /><div className="steps-grid">{["Клиент посещает ваш бизнес", "Прикладывает смартфон к OneTap", "Открывается профиль компании в 2ГИС", "Клиент оставляет отзыв"].map((step, index) => <Reveal key={step} className="step-card"><span className="step-number">0{index + 1}</span><div className="step-line" /><CircleDot className="mb-9 size-5 text-[#17B26A]" /><h3 className="max-w-[190px] text-xl leading-tight text-white">{step}</h3>{index < 3 && <ArrowDownRight className="absolute bottom-6 right-6 size-5 text-white/20" />}</Reveal>)}</div></div>
				</section>

				<section id="product" className="section-shell bg-[#0A0D0F]">
					<div className="container"><SectionIntro index="02" eyebrow="PRODUCT SHOWCASE" title="Технология, которая выглядит как часть вашего бизнеса." copy="OneTap создан не только для удобства. Карточка должна органично выглядеть в интерьере компании и восприниматься как полноценная часть клиентского опыта." /><div className="media-grid"><Placeholder kind="01 / HERO SHOT" label="Большое фото карты" className="min-h-[360px] md:col-span-2 md:row-span-2" /><Placeholder kind="02 / PRODUCT DETAIL" label="Крупный product shot" /><Placeholder kind="03 / DEMO VIDEO" label="Видео демонстрации работы" /><Placeholder kind="04 / IN CONTEXT" label="Фото в реальном заведении" /><Placeholder kind="05 / MATERIAL" label="Детали материала и дизайна" /></div></div>
				</section>

				<section id="experience" className="section-shell">
					<div className="container"><SectionIntro index="03" eyebrow="THE EXPERIENCE" title="Сделайте путь до отзыва максимально простым." /><div className="experience-grid"><Reveal className="scenario-card muted-scenario"><span className="tech-label text-[#6f797f]">ОБЫЧНЫЙ СЦЕНАРИЙ</span><div className="scenario-steps"><span>Найти компанию</span><MoveRight /><span>открыть 2ГИС</span><MoveRight /><span>найти профиль</span><MoveRight /><span>открыть отзывы</span><MoveRight /><span>оставить отзыв</span></div></Reveal><Reveal className="scenario-card accent-scenario"><span className="tech-label text-[#17B26A]">ONETAP</span><div className="scenario-steps"><span>Прикосновение</span><MoveRight /><span>2ГИС</span><MoveRight /><span className="text-[#17B26A]">отзыв</span></div><div className="mt-10 h-px bg-[#17B26A]/30" /><p className="mt-5 max-w-sm text-lg leading-7 text-white">Чем меньше действий — тем проще клиенту оставить отзыв.</p></Reveal></div></div>
				</section>

				<section id="business" className="section-shell border-t border-white/10 bg-[#0A0D0F]"><div className="container"><SectionIntro index="04" eyebrow="FOR BUSINESS" title="Для одной точки. Для сети. Для любого бизнеса." /><div className="industry-grid">{industries.map(([name, Icon]) => <Reveal key={name} className="industry-card"><Icon className="size-6 text-[#17B26A]" strokeWidth={1.5} /><span>{name}</span><ArrowUpRight className="ml-auto size-4 text-white/25" /></Reveal>)}</div><div className="mt-8 flex items-center gap-4 border-l-2 border-[#17B26A] pl-5 text-lg text-[#c3c9cc]">OneTap можно внедрить в одной точке или масштабировать на несколько филиалов.</div></div></section>

				<section id="cases" className="section-shell"><div className="container"><SectionIntro index="05" eyebrow="CASES / IN PROGRESS" title="OneTap уже работает в реальном бизнесе." copy="Здесь появятся ваши истории внедрения — без выдуманных цифр и громких обещаний." /><div className="cases-grid">{["Фото или видео кейса", "Название и сфера", "Описание внедрения"].map((label, index) => <Reveal key={label} className="case-card"><div className="case-media"><span className="tech-label text-[#17B26A]">CASE 0{index + 1}</span><MapPin className="size-5 text-white/20" /></div><div className="mt-5 flex items-start justify-between gap-5"><div><h3 className="text-xl text-white">Кейс появится здесь</h3><p className="mt-2 text-sm leading-6 text-[#707980]">{label}<br />Сфера / филиалы / результат</p></div><ArrowUpRight className="size-4 text-white/25" /></div></Reveal>)}</div></div></section>

				<section className="section-shell border-y border-white/10 bg-[#0A0D0F]"><div className="container"><SectionIntro index="06" eyebrow="WHY ONETAP" title="Почему OneTap" /><div className="why-grid">{[["01", "ONE TAP", "Одно касание вместо поиска компании."], ["02", "2GIS FIRST", "Прямой переход клиента к профилю компании в 2ГИС."], ["03", "PREMIUM HARDWARE", "Карточка выглядит как часть бренда и интерьера бизнеса."], ["04", "SCALE", "Подходит как для одной точки, так и для сети филиалов."]].map(([number, heading, copy]) => <Reveal key={number} className="why-card"><span className="tech-label text-[#17B26A]">{number}</span><h3 className="mt-16 text-2xl tracking-[-0.03em] text-white">{heading}</h3><p className="mt-4 text-sm leading-6 text-[#8A929A]">{copy}</p></Reveal>)}</div></div></section>

				<section className="section-shell"><div className="container"><div className="network-panel"><div className="network-copy"><div className="tech-label text-[#17B26A]">07 / NETWORKS</div><h2 className="display-heading mt-5 text-4xl leading-[0.96] tracking-[-0.05em] sm:text-6xl">Одна система<br />для всех ваших точек.</h2><p className="mt-7 max-w-md text-base leading-7 text-[#8A929A]">Если у бизнеса несколько филиалов, OneTap можно установить в каждой точке и сделать процесс взаимодействия с отзывами единым и удобным.</p><div className="mt-8 flex items-center gap-3 text-lg text-white"><span className="size-2 rounded-full bg-[#17B26A] shadow-[0_0_16px_rgba(23,178,106,.7)]" />1 точка или 50 филиалов — принцип работы остаётся простым.</div></div><div className="network-graphic"><div className="network-orbit orbit-one" /><div className="network-orbit orbit-two" /><div className="network-core"><span>ONE<br />TAP<span className="text-[#17B26A]">.</span></span></div>{["01", "02", "03", "04", "05"].map((number, index) => <div key={number} className={`network-node node-${index + 1}`}><span>{number}</span><i /></div>)}</div></div></div></section>

				<section id="price" className="section-shell border-t border-white/10 bg-[#0A0D0F]"><div className="container"><SectionIntro index="08" eyebrow="PRICE" title="Начните собирать отзывы проще." /><Reveal className="price-card"><div><div className="tech-label text-[#17B26A]">ONETAP / NFC-КАРТОЧКА</div><h3 className="mt-7 text-4xl tracking-[-0.05em] text-white sm:text-6xl">OneTap<span className="text-[#17B26A]">.</span></h3><p className="mt-3 text-[#8A929A]">NFC-карточка для бизнеса</p></div><div className="price-value"><span>12 900</span><small>₸</small></div><div className="price-included"><p className="tech-label text-[#8A929A]">В КОМПЛЕКТЕ</p>{["NFC-карточка OneTap", "Настройка ссылки на 2ГИС", "Готовность к использованию"].map((item) => <div key={item} className="mt-4 flex items-center gap-3 text-[#d7dcde]"><Check className="size-4 text-[#17B26A]" />{item}</div>)}</div><div className="price-action"><a href={WHATSAPP} target="_blank" rel="noreferrer" className="button-primary w-full justify-center">Заказать OneTap <ArrowUpRight className="size-4" /></a><p className="mt-4 text-center text-xs leading-5 text-[#6f797f]">Условия для нескольких филиалов — по запросу.</p></div></Reveal></div></section>

				<section id="faq" className="section-shell"><div className="container"><SectionIntro index="09" eyebrow="FAQ" title="Вопросы, которые возникают перед подключением." /><div className="faq-list">{faqs.map(([question, answer], index) => <Reveal key={question}><button type="button" className={`faq-row ${openFaq === index ? "faq-open" : ""}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span className="text-left text-lg text-white">{question}</span><span className="faq-icon">{openFaq === index ? <Minus className="size-4" /> : <ChevronDown className="size-4" />}</span>{openFaq === index && <p className="faq-answer">{answer}</p>}</button></Reveal>)}</div></div></section>

				<section className="final-cta-section"><div className="container"><Reveal className="final-cta"><div className="tech-label text-[#17B26A]">10 / NEXT REVIEW</div><h2 className="display-heading mt-7 max-w-4xl text-5xl leading-[0.9] tracking-[-0.06em] sm:text-8xl">Сделайте следующий<br /><span className="text-[#8A929A]">отзыв проще.</span></h2><p className="mt-8 max-w-xl text-lg leading-7 text-[#8A929A]">Подключите OneTap и сократите путь клиента до вашей компании в 2ГИС до одного касания.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href={WHATSAPP} target="_blank" rel="noreferrer" className="button-primary">Подключить OneTap <ArrowUpRight className="size-4" /></a><a href={WHATSAPP} target="_blank" rel="noreferrer" className="button-secondary">Написать в WhatsApp <ArrowUpRight className="size-4" /></a></div></Reveal></div></section>
			</main>

			<footer className="border-t border-white/10 bg-[#07090A]"><div className="container py-9"><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><a href="#top" className="wordmark text-xl tracking-[-0.05em] text-white">OneTap<span className="text-[#17B26A]">.</span></a><p className="mt-3 text-sm text-[#6f797f]">NFC решения для бизнеса</p></div><div className="flex flex-wrap items-center gap-6"><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="footer-link"><Camera className="size-4" /> Instagram</a><a href={WHATSAPP} target="_blank" rel="noreferrer" className="footer-link"><ArrowUpRight className="size-4" /> WhatsApp</a></div></div><div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] text-[#515a60] sm:flex-row sm:items-center sm:justify-between"><span className="tech-label">BLACK × GREEN × TECHNOLOGY × BUSINESS</span><span className="tech-label">© {new Date().getFullYear()} ONETAP KZ</span></div></div></footer>
		</div>
	);
}
