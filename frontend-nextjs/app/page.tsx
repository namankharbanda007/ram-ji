import Image from "next/image";
import Link from "next/link";

const navLinks = [
    { label: "Data Quest", href: "https://dataquest.nvg8.io/" },
    { label: "Docs", href: "https://docs.nvg8.io/" },
    { label: "Blog", href: "https://paragraph.xyz/@navigate" },
    { label: "Discord", href: "https://discord.com/invite/nvg8" },
];

export default function HomePage() {
    return (
        <div className="min-h-screen">
            <header className="sticky top-0 z-50 px-4 pt-4">
                <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between rounded-[999px] border border-cl-white/10 bg-[#232323] px-6 py-4 text-cl-white">
                    <Link
                        href="/"
                        className="font-grotesk text-[2.2rem] font-black leading-none tracking-[-0.04em]"
                        aria-label="NVG8"
                    >
                        NVG8
                    </Link>

                    <nav className="hidden items-center gap-6 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="font-aeonik text-[1.4rem] font-medium tracking-[0.01em] text-cl-white/90 transition-colors hover:text-cl-white"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <a
                        href="https://dataquest.nvg8.io/"
                        target="_blank"
                        rel="noreferrer"
                        className="hidden rounded-full bg-cl-orange px-5 py-3 font-grotesk text-[1.6rem] font-black leading-none tracking-[-0.04em] text-cl-black shadow-sm transition-transform hover:-translate-y-[1px] md:inline-flex"
                    >
                        Launch
                    </a>
                </div>
            </header>

            <main className="mx-auto w-full max-w-[1200px] px-4 pb-24">
                <section className="relative overflow-hidden rounded-[3.5rem] border border-cl-black/15 bg-nvg8-hero px-8 py-20 sm:px-12 md:py-28">
                    <Image
                        src="/images/nvg8/corner-badge.svg"
                        alt="NVG8 badge"
                        width={160}
                        height={160}
                        className="absolute right-0 top-0 h-[120px] w-[120px] md:h-[160px] md:w-[160px]"
                        priority
                    />

                    <div className="max-w-[42rem]">
                        <p className="text-body2 text-cl-black/70">
                            Data Quest
                        </p>
                        <h1 className="text-headline1 mt-6">Navigate</h1>
                        <p className="text-body1 mt-8 max-w-[34rem] text-cl-black/80">
                            Navigate is building the world’s largest decentralized data platform.
                            Earn from your data and meet your Navigator — a one-of-a-kind reflection
                            of your digital journey.
                        </p>

                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="https://dataquest.nvg8.io/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-[5.2rem] items-center justify-center rounded-full bg-cl-orange px-8 font-grotesk text-[2rem] font-black leading-none tracking-[-0.04em] text-cl-black transition-transform hover:-translate-y-[1px]"
                            >
                                Sign up
                            </a>
                            <a
                                href="https://docs.nvg8.io/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-[5.2rem] items-center justify-center rounded-full border border-cl-black bg-cl-cream px-8 font-grotesk text-[2rem] font-black leading-none tracking-[-0.04em] text-cl-black transition-transform hover:-translate-y-[1px]"
                            >
                                Read docs
                            </a>
                        </div>
                    </div>
                </section>

                <section className="mt-16 grid gap-8 lg:grid-cols-2">
                    <div className="rounded-[3.5rem] border border-cl-black bg-cl-black px-8 py-14 text-cl-white sm:px-12">
                        <p className="text-body2 text-cl-white/70">Data Quest</p>
                        <h2 className="text-headline4 mt-6">
                            Earn from your data.
                        </h2>
                        <p className="text-body1 mt-6 text-cl-white/80">
                            The more data you contribute to Navigate, the more your Navigator learns
                            from your habits and interests — creating a one-of-a-kind reflection of
                            your digital journey.
                        </p>
                    </div>

                    <div className="rounded-[3.5rem] border border-cl-black bg-cl-white px-8 py-14 sm:px-12">
                        <p className="text-body2 text-cl-black/70">
                            Navigator Archetypes
                        </p>
                        <h2 className="text-headline4 mt-6">
                            Discover your Navigator.
                        </h2>
                        <p className="text-body1 mt-6 text-cl-black/80">
                            Navigators track the points you earn for contributing and helping build
                            the world’s largest decentralized data platform.
                        </p>
                    </div>
                </section>

                <section className="mt-16 rounded-[3.5rem] border border-cl-black bg-cl-white px-8 py-14 sm:px-12">
                    <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-body2 text-cl-black/70">Archetypes</p>
                            <h2 className="text-headline3 mt-6">Choose your path.</h2>
                            <p className="text-body1 mt-6 max-w-[46rem] text-cl-black/80">
                                Your Navigator evolves as you contribute — a living profile of how you
                                explore the internet, what you care about, and what you can earn.
                            </p>
                        </div>
                        <a
                            href="https://dataquest.nvg8.io/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-[6rem] items-center justify-center rounded-full bg-cl-lime px-10 font-grotesk text-[2.4rem] font-black leading-none tracking-[-0.04em] text-cl-black transition-transform hover:-translate-y-[1px]"
                        >
                            Start quest
                        </a>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        {[
                            {
                                title: "Explorer",
                                desc: "Contribute data and earn points as you uncover new quests.",
                                color: "bg-cl-purple-100",
                            },
                            {
                                title: "Builder",
                                desc: "Help shape the platform and level up your Navigator.",
                                color: "bg-cl-blue-300",
                            },
                            {
                                title: "Connector",
                                desc: "Join the community and share insights that matter.",
                                color: "bg-cl-orange-300",
                            },
                            {
                                title: "Guardian",
                                desc: "Own your data while protecting your privacy and preferences.",
                                color: "bg-cl-yellow-300",
                            },
                        ].map((card) => (
                            <div
                                key={card.title}
                                className={`rounded-[2.6rem] border border-cl-black px-8 py-10 ${card.color}`}
                            >
                                <h3 className="text-headline4">{card.title}</h3>
                                <p className="text-body1 mt-4 text-cl-black/80">
                                    {card.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="mt-16 overflow-hidden rounded-[3.5rem] border border-cl-black bg-cl-black text-cl-white">
                    <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <h2 className="text-headline3">
                                Sign up to <br /> earn from <br /> your data.
                            </h2>
                            <p className="text-body1 mt-8 max-w-[34rem] text-cl-white/80">
                                Join the community of Navigators reshaping data collection and earning
                                from their valuable data.
                            </p>

                            <a
                                href="https://dataquest.nvg8.io/"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-10 inline-flex h-[6rem] items-center justify-center rounded-full bg-cl-orange px-10 font-grotesk text-[2.4rem] font-black leading-none tracking-[-0.04em] text-cl-black transition-transform hover:-translate-y-[1px]"
                            >
                                Launch Data Quest
                            </a>
                        </div>

                        <div className="relative flex min-h-[16rem] items-end justify-center">
                            <Image
                                src="/images/nvg8/footer-chara-orig@lg.webp"
                                alt="Navigator silhouette"
                                width={640}
                                height={640}
                                className="absolute inset-x-0 bottom-0 mx-auto w-[80%] max-w-[22rem] opacity-80"
                                priority
                            />
                            <Image
                                src="/images/nvg8/footer-chara-cropped@lg.webp"
                                alt="Navigator silhouette"
                                width={640}
                                height={640}
                                className="relative w-[80%] max-w-[22rem]"
                                priority
                            />
                        </div>
                    </div>

                    <div className="grid gap-6 border-t border-cl-white/10 px-8 py-10 text-body2 sm:px-12 md:grid-cols-3">
                        <div>
                            <h3 className="font-aeonik text-[1.4rem] font-bold tracking-[0.01em]">
                                Experience
                            </h3>
                            <div className="mt-4 flex flex-col gap-2">
                                <a
                                    href="https://dataquest.nvg8.io/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-grotesk text-[1.8rem] font-black leading-none"
                                >
                                    Data Quest App
                                </a>
                                <a
                                    href="mailto:hello@nvg8.io"
                                    className="font-grotesk text-[1.8rem] font-black leading-none"
                                >
                                    Get In Touch
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-aeonik text-[1.4rem] font-bold tracking-[0.01em]">
                                Explore
                            </h3>
                            <div className="mt-4 flex flex-col gap-2">
                                <a
                                    href="https://docs.nvg8.io/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-grotesk text-[1.8rem] font-black leading-none"
                                >
                                    Visit Our Docs
                                </a>
                                <a
                                    href="https://paragraph.xyz/@navigate"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-grotesk text-[1.8rem] font-black leading-none"
                                >
                                    Our Blog
                                </a>
                            </div>
                        </div>

                        <div>
                            <div className="mt-8 flex gap-4 md:mt-0 md:justify-end">
                                <a
                                    href="https://discord.com/invite/nvg8"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-cl-white/15 px-6 py-3 font-grotesk text-[1.8rem] font-black leading-none transition-colors hover:bg-cl-lime hover:text-cl-black"
                                >
                                    Discord
                                </a>
                                <a
                                    href="https://x.com/navigate_ai"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-cl-white/15 px-6 py-3 font-grotesk text-[1.8rem] font-black leading-none transition-colors hover:bg-cl-lime hover:text-cl-black"
                                >
                                    X
                                </a>
                                <a
                                    href="https://warpcast.com/navigate"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-cl-white/15 px-6 py-3 font-grotesk text-[1.8rem] font-black leading-none transition-colors hover:bg-cl-lime hover:text-cl-black"
                                >
                                    Farcaster
                                </a>
                            </div>
                            <p className="mt-6 text-right text-cl-white/50">© Navigate 2024</p>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
